export interface ContributionDay {
  date: string;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GithubContributionData {
  status: 'ok' | 'unavailable';
  username: string;
  profileUrl: string;
  totalContributions: number | null;
  startDate: string | null;
  endDate: string | null;
  weeks: Array<Array<ContributionDay | null>>;
  fetchedAtIso: string;
}

const USERNAME = 'devhabil';
const PROFILE_URL = `https://github.com/${USERNAME}`;
const CONTRIBUTIONS_URL = `https://github.com/users/${USERNAME}/contributions`;
const MAX_HTML_LENGTH = 2 * 1024 * 1024;
const MAX_CONTRIBUTION_DAYS = 400;

let cachedPromise: Promise<GithubContributionData> | null = null;

function isValidIsoDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === value
  );
}

function buildWeeks(days: ContributionDay[]): Array<Array<ContributionDay | null>> {
  if (days.length === 0) {
    return [];
  }

  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const weeks: Array<Array<ContributionDay | null>> = [];

  const firstUtcDay = new Date(`${sorted[0].date}T00:00:00Z`).getUTCDay();
  if (Number.isNaN(firstUtcDay)) {
    return [];
  }

  let currentWeek: Array<ContributionDay | null> = Array.from({ length: firstUtcDay }, () => null);

  for (const day of sorted) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push(currentWeek);
  }

  return weeks;
}

function parseContributionHtml(html: string): GithubContributionData {
  const fetchedAtIso = new Date().toISOString();
  if (html.length === 0 || html.length > MAX_HTML_LENGTH) {
    return createUnavailableResult(fetchedAtIso);
  }

  // Order-independent, length-bounded attribute extraction (safe against ReDoS)
  const tdPattern = /<td\b[^>]{0,512}>/g;
  const dateAttrPattern = /\bdata-date="(\d{4}-\d{2}-\d{2})"/;
  const levelAttrPattern = /\bdata-level="([0-4])"/;
  const daysByDate = new Map<string, ContributionDay>();

  for (const match of html.matchAll(tdPattern)) {
    const tag = match[0];
    const dateMatch = dateAttrPattern.exec(tag);
    const levelMatch = levelAttrPattern.exec(tag);
    if (!dateMatch || !levelMatch) continue;

    const date = dateMatch[1];
    if (!isValidIsoDate(date)) continue;

    const levelNum = Number(levelMatch[1]);
    if (levelNum >= 0 && levelNum <= 4) {
      daysByDate.set(date, { date, level: levelNum as 0 | 1 | 2 | 3 | 4 });
      if (daysByDate.size > MAX_CONTRIBUTION_DAYS) {
        return createUnavailableResult(fetchedAtIso);
      }
    }
  }

  const days = Array.from(daysByDate.values()).sort((a, b) => a.date.localeCompare(b.date));
  if (days.length === 0) {
    return createUnavailableResult(fetchedAtIso);
  }

  const totalMatch =
    /(?<![\d,])(\d{1,3}(?:,\d{3}){0,3}|\d{1,9})\s+contributions?\s+in\s+the\s+last\s+year/i.exec(
      html
    );
  const parsedTotal = totalMatch ? Number(totalMatch[1].replaceAll(',', '')) : null;
  const totalContributions = Number.isFinite(parsedTotal) ? parsedTotal : null;

  const weeks = buildWeeks(days);
  if (weeks.length === 0) {
    return createUnavailableResult(fetchedAtIso);
  }

  return {
    status: 'ok',
    username: USERNAME,
    profileUrl: PROFILE_URL,
    totalContributions,
    startDate: days[0]?.date ?? null,
    endDate: days[days.length - 1]?.date ?? null,
    weeks,
    fetchedAtIso,
  };
}

function createUnavailableResult(fetchedAtIso = new Date().toISOString()): GithubContributionData {
  return {
    status: 'unavailable',
    username: USERNAME,
    profileUrl: PROFILE_URL,
    totalContributions: null,
    startDate: null,
    endDate: null,
    weeks: [],
    fetchedAtIso,
  };
}

async function fetchGithubContributionsInternal(): Promise<GithubContributionData> {
  if (process.env.DISABLE_GITHUB_CONTRIB_FETCH === '1') {
    return createUnavailableResult();
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(CONTRIBUTIONS_URL, {
      signal: controller.signal,
      redirect: 'error',
      headers: {
        'User-Agent': 'devhabil-portfolio-static-build',
        Accept: 'text/html',
      },
    });

    const contentType = response.headers.get('content-type')?.toLowerCase() ?? '';
    const contentLengthHeader = response.headers.get('content-length');
    const contentLength = contentLengthHeader ? Number(contentLengthHeader) : null;
    const responseHost = new URL(response.url || CONTRIBUTIONS_URL).hostname;
    if (
      !response.ok ||
      !contentType.includes('text/html') ||
      responseHost !== 'github.com' ||
      (contentLength !== null && Number.isFinite(contentLength) && contentLength > MAX_HTML_LENGTH)
    ) {
      return createUnavailableResult();
    }

    const html = await response.text();
    return parseContributionHtml(html);
  } catch {
    return createUnavailableResult();
  } finally {
    clearTimeout(timeout);
  }
}

export function getBuildTimeGithubContributions(): Promise<GithubContributionData> {
  if (!cachedPromise) {
    cachedPromise = fetchGithubContributionsInternal();
  }
  return cachedPromise;
}
