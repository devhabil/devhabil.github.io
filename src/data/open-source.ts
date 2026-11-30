import type { Locale } from '../i18n/config';

export interface ExternalContributionItem {
  id: string;
  repository: string;
  repositoryUrl: string;
  prNumber: number;
  title: string;
  url: string;
  status: 'MERGED';
  mergedDateIso: string;
  diffStat: string;
  relatedIssue: {
    number: number;
    title: string;
    url: string;
    status: 'OPEN';
  };
  locales: Record<
    Locale,
    {
      statusLabel: string;
      summary: string;
      relatedIssueNote: string;
    }
  >;
}

export const EXTERNAL_CONTRIBUTIONS: ExternalContributionItem[] = [
  {
    id: 'vps-pilot-pr-142',
    repository: 'sanda0/vps_pilot',
    repositoryUrl: 'https://github.com/sanda0/vps_pilot',
    prNumber: 142,
    title: 'fix(hub): correct misspelled Go file and variable names',
    url: 'https://github.com/sanda0/vps_pilot/pull/142',
    status: 'MERGED',
    mergedDateIso: '2026-11-08',
    diffStat: '4 files · +14 / -14',
    relatedIssue: {
      number: 136,
      title: 'Fix misspelled file and variable names',
      url: 'https://github.com/sanda0/vps_pilot/issues/136',
      status: 'OPEN',
    },
    locales: {
      en: {
        statusLabel: 'Merged',
        summary:
          'Fixed Go backend naming issues by renaming misspelled files via git mv and correcting nodeHander → nodeHandler and dashbaord → dashboard without changing runtime behavior or APIs (go vet ./... passed).',
        relatedIssueNote: 'Addresses the Go backend portion; remaining JavaScript scope is still open.',
      },
      id: {
        statusLabel: 'Merged',
        summary:
          'Memperbaiki kesalahan penamaan backend Go melalui penggantian nama file via git mv serta koreksi nodeHander → nodeHandler dan dashbaord → dashboard tanpa mengubah perilaku API (go vet ./... lulus).',
        relatedIssueNote: 'Menyelesaikan bagian backend Go; sisa cakupan JavaScript masih terbuka.',
      },
    },
  },
];
