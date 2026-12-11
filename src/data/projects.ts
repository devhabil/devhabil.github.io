import type { Locale } from '../i18n/config';

export type ProjectId =
  | 'ai-development-workflow'
  | 'stockcore-api'
  | 'devhabil-github-io'
  | 'fmcg-demand-forecasting'
  | 'orgsync'
  | 'workforce-api'
  | 'satu-banking';

export type ProjectTier = 'featured' | 'additional';

export interface TechStackGroup {
  category: string;
  items: string[];
}

export interface TechnicalDetailItem {
  title: string;
  content: string;
}

export interface ProjectShowcaseMeta {
  id: ProjectId;
  title: string;
  tier: ProjectTier;
  order: number;
  githubUrl: string;
  liveUrl?: string;
  repoLabel: string;
  primaryStack: string[];
  locales: Record<
    Locale,
    {
      tagline: string;
      contextLabel?: string;
      overview: string;
      shortSummary: string;
      highlights: string[];
      implementedItems?: string[];
      plannedItems?: string[];
      techStackGroups: TechStackGroup[];
      technicalDetails: TechnicalDetailItem[];
    }
  >;
}

export const PROJECTS_SHOWCASE: ProjectShowcaseMeta[] = [
  {
    id: 'ai-development-workflow',
    title: 'AI Development Workflow',
    tier: 'featured',
    order: 1,
    githubUrl: 'https://github.com/devhabil/ai-development-workflow',
    repoLabel: 'devhabil/ai-development-workflow',
    primaryStack: ['PowerShell', 'Markdown', 'GitHub Actions', 'Gitleaks'],
    locales: {
      en: {
        tagline: 'Three-layer framework for structured AI-assisted software engineering',
        contextLabel: 'Main Branch · No GitHub Release Yet',
        shortSummary:
          'Modular, agent-agnostic workflow framework defining governance rules, progressive context loading, portable skills, and fail-closed secret guardrails.',
        overview:
          'A modular repository that brings repeatable engineering discipline to AI-assisted development through a three-layer architecture: tool-neutral core policies, portable SDLC skills/roles, and thin runtime adapters.',
        highlights: [
          'Separates Universal Core (core/, <= 24 KB budget), portable Layer 2 workflows/skills/agents/templates, and thin Layer 3 adapters without duplicating canonical rules.',
          'Runtime-verified on Antigravity CLI (v1.5.20, Windows 10): zero-copy skills, 7 agent roles, live PreToolUse secret blocking (agy-secret-guard.ps1), and live --resume drift recovery.',
          'Includes thin adapters for OpenAI Codex CLI and Claude Code verified against official documentation and static configuration checks (not runtime-tested yet).',
          'Phases 1–8 are committed on main with GitHub Actions CI validation, a dry-run-by-default PowerShell installer, and redacted Gitleaks scanning (no GitHub Release or Git tag published yet).',
        ],
        techStackGroups: [
          { category: 'Scripting & Spec', items: ['PowerShell', 'Shell', 'Markdown', 'JSON Manifests'] },
          { category: 'Security & CI', items: ['Gitleaks', 'PreToolUse Hook', 'GitHub Actions'] },
          {
            category: 'Engineering Practices',
            items: [
              'Three-Layer Architecture',
              'Context Engineering',
              'Multi-Agent Governance',
              'Human-in-the-Loop Gates',
            ],
          },
        ],
        technicalDetails: [
          {
            title: 'Adapter Verification Boundaries',
            content:
              'Antigravity CLI (v1.5.20 on Windows 10) is runtime-verified end-to-end, including live PreToolUse read blocking and session resume. OpenAI Codex CLI and Claude Code adapters are documentation-verified and statically config-validated only—they have not been executed in live runtime tests.',
          },
          {
            title: 'Publication Status & Security Limits',
            content:
              'Phases 1–8 are pushed to main (latest commit e55df25), with v0.9.0-rc.1 noted as a release-readiness target rather than a published GitHub Release or Git tag. Markdown rules and command filters act as defense-in-depth guardrails, not OS-level sandboxing.',
          },
        ],
      },
      id: {
        tagline: 'Framework tiga lapis untuk rekayasa perangkat lunak berbantuan AI yang terstruktur',
        contextLabel: 'Branch Main · Belum Ada GitHub Release',
        shortSummary:
          'Framework alur kerja modular yang agnostik agen untuk tata kelola keamanan, pemuatan konteks bertahap, skill portabel, dan pengaman rahasia fail-closed.',
        overview:
          'Repositori modular yang membawa disiplin rekayasa terukur ke pengembangan berbantuan AI melalui arsitektur tiga lapis: kebijakan inti netral alat, skill/peran SDLC portabel, dan adapter runtime tipis.',
        highlights: [
          'Memisahkan Universal Core (core/, batas <= 24 KB), kapabilitas Layer 2 (workflows/skills/agents/templates), serta adapter Layer 3 tipis tanpa menduplikasi aturan kanonik.',
          'Terverifikasi runtime pada Antigravity CLI (v1.5.20, Windows 10): zero-copy skills, 7 peran agen, pemblokiran rahasia PreToolUse langsung (agy-secret-guard.ps1), serta pemulihan --resume.',
          'Menyertakan adapter tipis untuk OpenAI Codex CLI dan Claude Code yang diverifikasi melalui dokumentasi resmi serta validasi konfigurasi statis (belum diuji pada runtime).',
          'Fase 1–8 telah di-commit ke branch main dengan GitHub Actions CI, installer PowerShell dry-run-by-default, dan pemindaian Gitleaks teredaksi (belum ada GitHub Release maupun Git tag terbit).',
        ],
        techStackGroups: [
          { category: 'Skrip & Spesifikasi', items: ['PowerShell', 'Shell', 'Markdown', 'JSON Manifests'] },
          { category: 'Keamanan & CI', items: ['Gitleaks', 'PreToolUse Hook', 'GitHub Actions'] },
          {
            category: 'Praktik Rekayasa',
            items: [
              'Three-Layer Architecture',
              'Context Engineering',
              'Multi-Agent Governance',
              'Human-in-the-Loop Gates',
            ],
          },
        ],
        technicalDetails: [
          {
            title: 'Batas Verifikasi Adapter',
            content:
              'Antigravity CLI (v1.5.20 di Windows 10) terverifikasi langsung pada runtime, termasuk pemblokiran baca PreToolUse dan pemulihan sesi. Adapter OpenAI Codex CLI dan Claude Code baru diverifikasi berdasarkan dokumentasi dan konfigurasi statis—belum dijalankan pada pengujian runtime langsung.',
          },
          {
            title: 'Status Publikasi & Batas Keamanan',
            content:
              'Fase 1–8 sudah berada di branch main (commit terbaru e55df25), sedangkan v0.9.0-rc.1 adalah target kesiapan pra-rilis dan belum diterbitkan sebagai GitHub Release maupun Git tag. Aturan Markdown dan filter perintah bersifat defense-in-depth, bukan isolasi sandbox tingkat OS.',
          },
        ],
      },
    },
  },
  {
    id: 'stockcore-api',
    title: 'StockCore API',
    tier: 'featured',
    order: 2,
    githubUrl: 'https://github.com/devhabil/stockcore-api',
    repoLabel: 'devhabil/stockcore-api',
    primaryStack: ['Go', 'Chi v5', 'PostgreSQL 16', 'pgx v5'],
    locales: {
      en: {
        tagline: 'Go HTTP backend foundation for inventory and order management',
        contextLabel: 'Incremental Build',
        shortSummary:
          'Go HTTP API built with Chi v5, PostgreSQL 16, and raw parameterized pgxpool SQL, emphasizing strict payload validation and atomic mutations.',
        overview:
          'An incrementally built Go backend service for inventory and order management using Chi v5, raw parameterized SQL over pgxpool, structured log redaction, and database-independent unit and HTTP tests.',
        highlights: [
          'Layered Handler → Service → Repository → PostgreSQL design with Chi v5 routing and raw parameterized SQL via pgx/v5 (no ORM).',
          'Complete /api/v1/products CRUD with UUID validation, bounded offset pagination (OFFSET <= 2147483647), atomic PATCH via UPDATE ... RETURNING, and race-free DELETE via RowsAffected.',
          'Strict JSON decoding rejecting unknown fields, trailing objects, and >1 MiB bodies (413); 409 on duplicate SKU; generic 500 hiding database internals.',
          'Middleware covering request ID, redacted JSON logging (log/slog excluding headers, query, body, and credentials), panic recovery, 10s timeout, and graceful shutdown.',
        ],
        implementedItems: [
          'GET /health endpoint and PostgreSQL pgxpool startup Ping verification (5s timeout, max 10 conns)',
          'Full /api/v1/products CRUD (POST, paginated GET list, GET/{id}, atomic PATCH/{id}, hard DELETE/{id})',
          'SQL migration 000001_create_products with UUID primary key, unique SKU, and price/stock CHECK constraints',
          'Middleware chain (request ID, redacted slog logging, recovery, 10s timeout) and graceful SIGINT/SIGTERM shutdown',
          'Automated unit & net/http/httptest suite runnable without a live database',
        ],
        plannedItems: [
          'Redis caching layer',
          'JWT authentication (current endpoints are unauthenticated)',
          'Docker containerization support',
          'CI/CD pipeline automation',
        ],
        techStackGroups: [
          { category: 'Language & Router', items: ['Go (go.mod 1.27.3)', 'Chi v5'] },
          { category: 'Database', items: ['PostgreSQL 16', 'pgx v5 / pgxpool', 'Raw SQL Migrations'] },
          { category: 'Observability & Tests', items: ['log/slog', 'testing', 'net/http/httptest'] },
        ],
        technicalDetails: [
          {
            title: 'Atomic Mutations & Input Integrity',
            content:
              'PATCH /api/v1/products/{id} executes a single parameterized UPDATE ... RETURNING statement to avoid SELECT-then-UPDATE races; omitted fields stay unchanged while description: null clears the column. DELETE checks RowsAffected to distinguish 204 from 404.',
          },
          {
            title: 'Implemented vs. Planned Scope',
            content:
              'Current endpoints serve the products resource without authentication middleware yet. Redis caching, JWT auth, Docker packaging, and CI/CD remain planned roadmap items.',
          },
        ],
      },
      id: {
        tagline: 'Fondasi backend HTTP Go untuk manajemen inventaris dan pesanan',
        contextLabel: 'Pengembangan Bertahap',
        shortSummary:
          'HTTP API Go menggunakan Chi v5, PostgreSQL 16, dan raw SQL berparameter pgxpool dengan fokus pada validasi payload ketat dan mutasi atomik.',
        overview:
          'Layanan backend Go yang dibangun bertahap untuk manajemen inventaris dan pesanan menggunakan Chi v5, raw SQL berparameter lewat pgxpool, redaksi log terstruktur, serta pengujian unit dan HTTP tanpa database hidup.',
        highlights: [
          'Desain berlapis Handler → Service → Repository → PostgreSQL menggunakan router Chi v5 dan raw SQL berparameter via pgx/v5 (tanpa ORM).',
          'CRUD lengkap /api/v1/products dengan validasi UUID, paginasi offset terbatas (OFFSET <= 2147483647), PATCH atomik lewat UPDATE ... RETURNING, dan DELETE bebas race condition lewat RowsAffected.',
          'Decoding JSON ketat yang menolak field tak dikenal, objek ganda, dan body >1 MiB (413); kode 409 untuk SKU duplikat; kode 500 generik tanpa membocorkan detail DB.',
          'Middleware mencakup request ID, logging JSON teredaksi (log/slog tanpa header, query, body, dan kredensial), panic recovery, timeout 10 detik, serta graceful shutdown.',
        ],
        implementedItems: [
          'Endpoint GET /health dan verifikasi Ping pgxpool saat startup (timeout 5 detik, maks 10 koneksi)',
          'CRUD lengkap /api/v1/products (POST, GET list berpaginasi, GET/{id}, PATCH/{id} atomik, DELETE/{id} permanen)',
          'Migrasi SQL 000001_create_products dengan primary key UUID, SKU unik, dan CHECK constraint harga/stok',
          'Rantai middleware (request ID, logging slog teredaksi, recovery, timeout 10 detik) dan graceful shutdown SIGINT/SIGTERM',
          'Suite pengujian otomatis (testing & net/http/httptest) yang berjalan tanpa database hidup',
        ],
        plannedItems: [
          'Lapisan caching Redis',
          'Autentikasi JWT (endpoint saat ini belum terautentikasi)',
          'Dukungan kontainerisasi Docker',
          'Otomatisasi pipeline CI/CD',
        ],
        techStackGroups: [
          { category: 'Bahasa & Router', items: ['Go (go.mod 1.27.3)', 'Chi v5'] },
          { category: 'Basis Data', items: ['PostgreSQL 16', 'pgx v5 / pgxpool', 'Migrasi Raw SQL'] },
          { category: 'Observabilitas & Uji', items: ['log/slog', 'testing', 'net/http/httptest'] },
        ],
        technicalDetails: [
          {
            title: 'Mutasi Atomik & Integritas Masukan',
            content:
              'PATCH /api/v1/products/{id} menjalankan satu kueri UPDATE ... RETURNING berparameter untuk menghindari race condition SELECT-lalu-UPDATE; field yang tidak dikirim tetap utuh sementara description: null mengosongkan kolom. DELETE memeriksa RowsAffected untuk membedakan 204 dari 404.',
          },
          {
            title: 'Cakupan Terimplementasi vs. Direncanakan',
            content:
              'Endpoint saat ini melayani sumber daya products dan belum memiliki autentikasi. Redis caching, autentikasi JWT, Docker, dan CI/CD dicatat sebagai item roadmap terencana.',
          },
        ],
      },
    },
  },
  {
    id: 'devhabil-github-io',
    title: 'Personal Portfolio',
    tier: 'featured',
    order: 3,
    githubUrl: 'https://github.com/devhabil/devhabil.github.io',
    liveUrl: 'https://devhabil.github.io',
    repoLabel: 'devhabil/devhabil.github.io',
    primaryStack: ['Astro 7', 'TypeScript', 'Tailwind CSS v4', 'GitHub Actions'],
    locales: {
      en: {
        tagline: 'Bilingual software engineering portfolio and technical writing platform',
        shortSummary:
          'Static-first English and Indonesian portfolio built with Astro 7, Tailwind CSS v4, interactive SVG architecture diagrams, and zero client framework overhead.',
        overview:
          'My personal engineering portfolio (devhabil.github.io) engineered with Astro 7 and Tailwind CSS v4. Combines typed bilingual content, hybrid project tabs, interactive SVG diagrams, draft-isolated article infrastructure, and automated GitHub Pages deployment.',
        highlights: [
          'Zero client-side UI frameworks: static HTML and inline SVG with lightweight native TypeScript for theme persistence, keyboard tabs, and diagram inspection.',
          'Astro Content Collections with strict Zod schemas for projects and bilingual articles, enforcing fail-closed draft isolation across routes and sitemap.xml.',
          'SEO and accessibility foundations: bidirectional hreflang alternates, XSS-escaped JSON-LD structured data, WCAG AA dark/light contrast, and full no-JavaScript fallbacks.',
          'Automated static builds via GitHub Actions to GitHub Pages, developed using the adopted AI Development Workflow and redacted Gitleaks scanning.',
        ],
        techStackGroups: [
          { category: 'Web & Styling', items: ['Astro 7', 'TypeScript', 'Tailwind CSS v4', 'Inter Variable'] },
          { category: 'Content & SEO', items: ['Content Collections', 'Zod Schemas', 'JSON-LD', 'Sitemap XML'] },
          { category: 'Delivery', items: ['GitHub Actions', 'GitHub Pages'] },
        ],
        technicalDetails: [
          {
            title: 'Progressive Enhancement & No-JS Fallback',
            content:
              'Interactive tabs, architecture node inspectors, and theme controls degrade cleanly without JavaScript—all project sections, diagrams, and native <details> references remain readable directly from static HTML.',
          },
          {
            title: 'Security & Metadata Hygiene',
            content:
              'JSON-LD output escapes HTML-significant characters prior to serialization, external links enforce rel="noopener noreferrer", and GitHub activity parsing validates content types, payload sizes, and calendar dates without exposing client tokens.',
          },
        ],
      },
      id: {
        tagline: 'Portofolio rekayasa perangkat lunak dwibahasa dan platform tulisan teknis',
        shortSummary:
          'Portofolio statis dwibahasa (Inggris & Indonesia) berbasis Astro 7, Tailwind CSS v4, diagram arsitektur SVG interaktif, tanpa beban framework sisi klien.',
        overview:
          'Portofolio rekayasa pribadi saya (devhabil.github.io) yang dibangun menggunakan Astro 7 dan Tailwind CSS v4. Memadukan konten dwibahasa bertipe ketat, tab proyek hibrida, diagram SVG interaktif, infrastruktur artikel terisolasi draft, dan deploy otomatis ke GitHub Pages.',
        highlights: [
          'Tanpa framework UI sisi klien: HTML statis dan SVG inline dengan TypeScript native ringan untuk persistensi tema, tab keyboard, dan inspektor diagram.',
          'Astro Content Collections dengan skema Zod ketat untuk proyek dan artikel dwibahasa, menerapkan isolasi draft fail-closed di seluruh rute dan sitemap.xml.',
          'Fondasi SEO dan aksesibilitas: tag hreflang dua arah, data terstruktur JSON-LD aman XSS, kontras WCAG AA di tema gelap/terang, serta fallback penuh tanpa JavaScript.',
          'Build statis otomatis via GitHub Actions ke GitHub Pages, dikembangkan menggunakan AI Development Workflow terpasang dan pemindaian Gitleaks teredaksi.',
        ],
        techStackGroups: [
          { category: 'Web & Gaya', items: ['Astro 7', 'TypeScript', 'Tailwind CSS v4', 'Inter Variable'] },
          { category: 'Konten & SEO', items: ['Content Collections', 'Skema Zod', 'JSON-LD', 'Sitemap XML'] },
          { category: 'Pengiriman', items: ['GitHub Actions', 'GitHub Pages'] },
        ],
        technicalDetails: [
          {
            title: 'Progressive Enhancement & Fallback Tanpa JS',
            content:
              'Tab interaktif, inspektor node diagram, dan pengalih tema tetap berfungsi layak tanpa JavaScript—seluruh bagian proyek, diagram, dan referensi <details> native tetap terbaca langsung dari HTML statis.',
          },
          {
            title: 'Kebersihan Keamanan & Metadata',
            content:
              'Output JSON-LD meng-escape karakter HTML penting sebelum serialisasi, tautan eksternal menerapkan rel="noopener noreferrer", dan parser aktivitas GitHub memvalidasi tipe konten, ukuran payload, serta tanggal kalender tanpa token klien.',
          },
        ],
      },
    },
  },
  {
    id: 'fmcg-demand-forecasting',
    title: 'FMCG Multi-SKU Demand Forecasting & Restock Optimization System',
    tier: 'featured',
    order: 7,
    githubUrl: 'https://github.com/devhabil/fmcg-demand-forecasting',
    repoLabel: 'devhabil/fmcg-demand-forecasting',
    primaryStack: ['Python', 'PostgreSQL', 'LightGBM', 'XGBoost', 'SHAP', 'FastAPI', 'Docker'],
    locales: {
      en: {
        tagline:
          'End-to-end demand forecasting and (s, S) restock optimization for Indonesian multi-SKU FMCG supply chains',
        contextLabel: 'Data Science · Machine Learning & MLOps',
        shortSummary:
          'End-to-end multi-SKU FMCG demand forecasting and (s, S) inventory restock system built with PostgreSQL window SQL, LightGBM/XGBoost (20.18% WMAPE), SHAP, and containerized FastAPI (< 768 MB RAM).',
        overview:
          'An end-to-end demand forecasting and inventory restock optimization system engineered for Indonesian multi-SKU, multi-region FMCG distribution (54,825 daily transactions across 15 SKUs and 5 regions). Combines a PostgreSQL star schema and 49 leakage-free analytical SQL features with LightGBM/XGBoost modeling, SHAP explainability, automated (s, S) restock policies, and a lightweight CPU-only FastAPI Docker service with drift monitoring and Power BI integration readiness.',
        highlights: [
          'Models 54,825 daily transactions across 15 SKUs and 5 Indonesian distribution regions, capturing payday surges, weekend dynamics, Ramadan seasonality, and promotional elasticity.',
          'Designs a PostgreSQL star schema and analytical SQL CTE pipeline with strict window frames (ROWS BETWEEN N PRECEDING AND 1 PRECEDING) generating 49 leakage-free engineered features.',
          'Benchmarks Ridge, LightGBM (3-fold chronological TimeSeriesSplit), and XGBoost with SHAP TreeExplainer—achieving 20.18% validation WMAPE (+19.52% improvement over the SQL 7-Day Moving Average baseline).',
          'Automates 95% service-level Safety Stock, Reorder Point (ROP), and Recommended Order Quantity (ROQ) under an (s, S) policy, served via CPU-only containerized FastAPI (< 768 MB RAM) with drift monitoring and Power BI readiness.',
        ],
        techStackGroups: [
          {
            category: 'Data & Analytical SQL',
            items: ['Python', 'PostgreSQL', 'SQL (CTE & Window Functions)', 'Star Schema'],
          },
          {
            category: 'ML & Explainability',
            items: ['LightGBM', 'XGBoost', 'Ridge', 'SHAP (TreeExplainer)', 'TimeSeriesSplit'],
          },
          {
            category: 'Inventory, Serving & MLOps',
            items: [
              'FastAPI',
              'Docker (< 768 MB RAM)',
              '(s, S) Policy (ROP / ROQ)',
              'Drift Monitoring',
              'Power BI Ready',
            ],
          },
        ],
        technicalDetails: [
          {
            title: 'Leakage-Free Feature Pipeline & Validation',
            content:
              'Analytical SQL CTEs compute all lag, rolling, and promotional features strictly over historical windows using ROWS BETWEEN N PRECEDING AND 1 PRECEDING across 49 engineered features. Ridge, LightGBM, and XGBoost are evaluated on a 3-fold chronological TimeSeriesSplit against a SQL 7-Day Moving Average baseline, reaching 20.18% validation WMAPE (+19.52% improvement) while SHAP TreeExplainer surfaces SKU- and region-level commercial drivers.',
          },
          {
            title: 'Restock Optimization & Production Footprint',
            content:
              'Forecast outputs drive an automated (s, S) inventory policy calculating Safety Stock at a 95% service level, Reorder Point (ROP), and Recommended Order Quantity (ROQ). The inference and restock service runs in a CPU-only FastAPI Docker container under a 768 MB memory footprint, equipped with drift monitoring and structured outputs ready for Power BI supply chain dashboards.',
          },
        ],
      },
      id: {
        tagline:
          'Sistem end-to-end demand forecasting dan optimasi restock (s, S) untuk rantai pasok FMCG multi-SKU Indonesia',
        contextLabel: 'Data Science · Machine Learning & MLOps',
        shortSummary:
          'Sistem end-to-end demand forecasting dan optimasi restock inventori (s, S) FMCG multi-SKU dengan PostgreSQL window SQL, LightGBM/XGBoost (20,18% WMAPE), SHAP, dan FastAPI Docker (< 768 MB RAM).',
        overview:
          'Sistem end-to-end demand forecasting dan optimasi restock inventori untuk skenario distribusi FMCG multi-SKU dan multi-wilayah Indonesia (54.825 transaksi harian pada 15 SKU dan 5 wilayah distribusi). Memadukan star schema PostgreSQL dan 49 fitur SQL analitik bebas leakage dengan pemodelan LightGBM/XGBoost, interpretabilitas SHAP, kebijakan restock (s, S) otomatis, serta layanan FastAPI Docker CPU-only (< 768 MB RAM) dengan drift monitoring dan kesiapan integrasi Power BI.',
        highlights: [
          'Memodelkan 54.825 transaksi harian pada 15 SKU dan 5 wilayah distribusi Indonesia, menangkap efek payday, pola akhir pekan, musiman Ramadan, dan elastisitas promo.',
          'Merancang star schema PostgreSQL dan pipeline SQL analitik berbasis CTE dengan Window Functions (ROWS BETWEEN N PRECEDING AND 1 PRECEDING) untuk menghasilkan 49 fitur rekayasa bebas data leakage.',
          'Melatih dan membandingkan Ridge, LightGBM (3-fold chronological TimeSeriesSplit), dan XGBoost dengan SHAP TreeExplainer—mencapai 20,18% validation WMAPE (peningkatan +19,52% dibanding baseline SQL 7-Day Moving Average).',
          'Mengotomatisasi perhitungan Safety Stock (95% service level), Reorder Point (ROP), dan Recommended Order Quantity (ROQ) berbasis kebijakan (s, S) lewat FastAPI terkontainerisasi CPU-only (< 768 MB RAM) dengan drift monitoring dan kesiapan Power BI.',
        ],
        techStackGroups: [
          {
            category: 'Data & SQL Analitik',
            items: ['Python', 'PostgreSQL', 'SQL (CTE & Window Functions)', 'Star Schema'],
          },
          {
            category: 'ML & Interpretabilitas',
            items: ['LightGBM', 'XGBoost', 'Ridge', 'SHAP (TreeExplainer)', 'TimeSeriesSplit'],
          },
          {
            category: 'Inventori, Serving & MLOps',
            items: [
              'FastAPI',
              'Docker (< 768 MB RAM)',
              'Kebijakan (s, S) (ROP / ROQ)',
              'Drift Monitoring',
              'Siap Power BI',
            ],
          },
        ],
        technicalDetails: [
          {
            title: 'Pipeline Fitur Bebas Leakage & Validasi',
            content:
              'CTE SQL analitik menghitung seluruh fitur lag, rolling, dan promo secara ketat hanya dari jendela historis menggunakan ROWS BETWEEN N PRECEDING AND 1 PRECEDING pada 49 fitur rekayasa. Ridge, LightGBM, dan XGBoost dievaluasi dengan 3-fold chronological TimeSeriesSplit terhadap baseline SQL 7-Day Moving Average, menghasilkan 20,18% validation WMAPE (peningkatan +19,52%) sementara SHAP TreeExplainer menjelaskan faktor permintaan bisnis per SKU dan wilayah.',
          },
          {
            title: 'Optimasi Restock & Jejak Memori Produksi',
            content:
              'Keluaran prediksi diteruskan ke kebijakan inventori (s, S) otomatis untuk menghitung Safety Stock pada tingkat layanan 95%, Reorder Point (ROP), dan Recommended Order Quantity (ROQ). API inferensi dan rekomendasi restock dikemas dalam kontainer Docker FastAPI berbasis CPU dengan jejak memori < 768 MB RAM, dilengkapi drift monitoring dan keluaran terstruktur siap integrasi dashboard Power BI.',
          },
        ],
      },
    },
  },
  {
    id: 'orgsync',
    title: 'OrgSync',
    tier: 'additional',
    order: 4,
    githubUrl: 'https://github.com/devhabil/OrgSync',
    repoLabel: 'devhabil/OrgSync',
    primaryStack: ['Java 17', 'Spring Boot 4.1', 'Spring Cloud', 'Netflix Eureka', 'MySQL'],
    locales: {
      en: {
        tagline: 'Three-service Spring Boot and Eureka microservices foundation',
        shortSummary:
          'Sanitized microservices repository demonstrating Eureka service discovery and OpenFeign REST calls across three Spring Boot services.',
        overview:
          'A sanitized portfolio microservices repository demonstrating service discovery and synchronous REST communication across three Spring Boot services: registry-service, department-service, and employee-service.',
        highlights: [
          'Three isolated Maven modules under backend/: registry-service (Netflix Eureka server), department-service, and employee-service.',
          'Service registration and discovery via Spring Cloud Netflix Eureka Client so services resolve peers logically.',
          'Inter-service HTTP calls from employee-service to department-service via Spring Cloud OpenFeign (APIClient), assembling ApiResponseDto payloads.',
          'Independent Spring Data JPA and MySQL persistence layers for Department and Employee entities.',
        ],
        techStackGroups: [
          { category: 'Language & Framework', items: ['Java 17', 'Spring Boot 4.1.0', 'Spring WebMVC'] },
          { category: 'Microservices', items: ['Spring Cloud 2025.1.2', 'Netflix Eureka', 'OpenFeign'] },
          { category: 'Persistence & Build', items: ['Spring Data JPA', 'MySQL', 'Lombok', 'Maven'] },
        ],
        technicalDetails: [
          {
            title: 'Verified Service Topology',
            content:
              'Contains exactly three services: registry-service for discovery, department-service for department operations, and employee-service storing employees while querying department details through OpenFeign APIClient.',
          },
          {
            title: 'Repository Scope Note',
            content:
              'Scoped as a sanitized learning and portfolio foundation focused on core discovery and inter-service REST calls; no attendance, payroll, config server, or API gateway modules exist in this repo.',
          },
        ],
      },
      id: {
        tagline: 'Fondasi microservices tiga layanan berbasis Spring Boot dan Eureka',
        shortSummary:
          'Repositori microservices tersanitasi yang mendemonstrasikan service discovery Eureka dan panggilan REST OpenFeign pada tiga layanan Spring Boot.',
        overview:
          'Repositori portofolio microservices tersanitasi yang mendemonstrasikan service discovery dan komunikasi REST sinkron pada tiga layanan Spring Boot: registry-service, department-service, dan employee-service.',
        highlights: [
          'Tiga modul Maven terpisah di backend/: registry-service (server Netflix Eureka), department-service, dan employee-service.',
          'Registrasi dan penemuan layanan via Spring Cloud Netflix Eureka Client agar layanan saling menemukan secara logis.',
          'Panggilan HTTP antar-layanan dari employee-service ke department-service lewat Spring Cloud OpenFeign (APIClient) untuk menyusun ApiResponseDto.',
          'Lapisan persistensi Spring Data JPA dan MySQL independen untuk entitas Department dan Employee.',
        ],
        techStackGroups: [
          { category: 'Bahasa & Framework', items: ['Java 17', 'Spring Boot 4.1.0', 'Spring WebMVC'] },
          { category: 'Microservices', items: ['Spring Cloud 2025.1.2', 'Netflix Eureka', 'OpenFeign'] },
          { category: 'Persistensi & Build', items: ['Spring Data JPA', 'MySQL', 'Lombok', 'Maven'] },
        ],
        technicalDetails: [
          {
            title: 'Topologi Layanan Terverifikasi',
            content:
              'Memuat tepat tiga layanan: registry-service untuk discovery, department-service untuk pengelolaan departemen, dan employee-service yang menyimpan data karyawan sekaligus memanggil detail departemen lewat OpenFeign APIClient.',
          },
          {
            title: 'Catatan Cakupan Repositori',
            content:
              'Dirancang sebagai fondasi pembelajaran dan portofolio yang berfokus pada service discovery dan komunikasi REST inti; tidak ada modul kehadiran, penggajian, config server, ataupun API gateway di repositori ini.',
          },
        ],
      },
    },
  },
  {
    id: 'workforce-api',
    title: 'Workforce API',
    tier: 'additional',
    order: 5,
    githubUrl: 'https://github.com/devhabil/workforce-api',
    repoLabel: 'devhabil/workforce-api',
    primaryStack: ['Java 21', 'Spring Boot 3.2', 'Spring Data JPA', 'MySQL', 'ModelMapper'],
    locales: {
      en: {
        tagline: 'Layered Spring Boot REST API for department and employee management',
        shortSummary:
          'Layered Java 21 & Spring Boot 3.2 REST service managing departments and employees over MySQL with ModelMapper DTO separation.',
        overview:
          'A layered Java 21 and Spring Boot 3.2 RESTful backend service managing organizational departments and employee records over MySQL with DTO separation via ModelMapper and explicit domain exceptions.',
        highlights: [
          'Clean layered structure (Controller → Service → Repository → MySQL) under dev.habil.employee_ms with full CRUD for /api/departments and /api/employees.',
          'Separates JPA entities (Department, Employee) from API request/response DTOs (DepartmentDto, EmployeeDto) using ModelMapper 3.2.0.',
          'Uses explicit domain exception types (BadRequestException, ResourceNotFoundException) for invalid inputs and missing records.',
          'Backed by Spring Data JPA repositories, MySQL Connector/J, and Maven.',
        ],
        techStackGroups: [
          { category: 'Language & Framework', items: ['Java 21', 'Spring Boot 3.2.5', 'Spring Web'] },
          { category: 'Data & Mapping', items: ['Spring Data JPA', 'MySQL', 'ModelMapper 3.2'] },
          { category: 'Build & Testing', items: ['Maven', 'Spring Boot Starter Test'] },
        ],
        technicalDetails: [
          {
            title: 'Endpoints & Domain Scope',
            content:
              'Exposes five CRUD operations each for /api/departments and /api/employees (POST, GET list, GET by ID, PUT by ID, DELETE by ID), focused strictly on department and employee records.',
          },
          {
            title: 'Manifest & Error Handling',
            content:
              'pom.xml specifies Java 21, Spring Boot 3.2.5, Spring Data JPA, MySQL Connector/J, and ModelMapper 3.2.0, paired with explicit BadRequestException and ResourceNotFoundException classes.',
          },
        ],
      },
      id: {
        tagline: 'REST API Spring Boot berlapis untuk pengelolaan departemen dan karyawan',
        shortSummary:
          'Layanan REST Java 21 & Spring Boot 3.2 berlapis untuk pengelolaan departemen dan karyawan di atas MySQL dengan pemisahan DTO ModelMapper.',
        overview:
          'Layanan backend RESTful berlapis berbasis Java 21 dan Spring Boot 3.2 untuk mengelola data departemen dan karyawan di atas MySQL dengan pemisahan DTO melalui ModelMapper dan pengecualian domain eksplisit.',
        highlights: [
          'Struktur berlapis rapi (Controller → Service → Repository → MySQL) pada paket dev.habil.employee_ms dengan CRUD penuh untuk /api/departments dan /api/employees.',
          'Memisahkan entitas JPA (Department, Employee) dari DTO request/response API (DepartmentDto, EmployeeDto) menggunakan ModelMapper 3.2.0.',
          'Menggunakan kelas pengecualian domain eksplisit (BadRequestException, ResourceNotFoundException) untuk masukan tidak valid dan data yang tidak ditemukan.',
          'Didukung repositori Spring Data JPA, MySQL Connector/J, dan Maven.',
        ],
        techStackGroups: [
          { category: 'Bahasa & Framework', items: ['Java 21', 'Spring Boot 3.2.5', 'Spring Web'] },
          { category: 'Data & Pemetaan', items: ['Spring Data JPA', 'MySQL', 'ModelMapper 3.2'] },
          { category: 'Build & Pengujian', items: ['Maven', 'Spring Boot Starter Test'] },
        ],
        technicalDetails: [
          {
            title: 'Endpoint & Cakupan Domain',
            content:
              'Menyediakan masing-masing lima operasi CRUD untuk /api/departments dan /api/employees (POST, GET daftar, GET per ID, PUT per ID, DELETE per ID) yang berfokus pada data departemen dan karyawan.',
          },
          {
            title: 'Manifes & Penanganan Kesalahan',
            content:
              'pom.xml menetapkan Java 21, Spring Boot 3.2.5, Spring Data JPA, MySQL Connector/J, dan ModelMapper 3.2.0 bersama kelas BadRequestException dan ResourceNotFoundException.',
          },
        ],
      },
    },
  },
  {
    id: 'satu-banking',
    title: 'SATU Banking',
    tier: 'additional',
    order: 6,
    githubUrl: 'https://github.com/devhabil/Satu_Banking',
    repoLabel: 'devhabil/Satu_Banking',
    primaryStack: ['Java', 'Spring Boot 2.7', 'Spring Security / OAuth2', 'PostgreSQL', 'Apache Kafka'],
    locales: {
      en: {
        tagline: 'Core banking backend built as the SYNRGY Academy & BCA bootcamp team project',
        contextLabel: 'Bootcamp Team Project · SYNRGY Academy & BCA',
        shortSummary:
          'Collaborative bootcamp team core banking backend covering OAuth2/JWT auth, accounts, transfers, QRIS, mutations, PostgreSQL, and Apache Kafka.',
        overview:
          'A collaborative core banking backend built as the final team project at SYNRGY Academy & BCA. Covers authentication, accounts, transfers, QRIS payments, transaction history, and notifications.',
        highlights: [
          'Built collaboratively within a cross-functional bootcamp team (finalProject_synrgy) using Java, Spring Boot 2.7.14, Spring Data JPA, and PostgreSQL.',
          'Secures routes with Spring Security, OAuth2 authorization/resource servers, JWT access token conversion, and role-path mappings.',
          'Implements domain controllers for Auth/OTP, accounts (Rekening), transfers & balance checks (Action), mutation history (Mutasi), QRIS (ZXing), and notifications.',
          'Integrates Apache Kafka (spring-kafka), WebSocket, email notifications, OpenAPI/Swagger UI, Docker Compose, and GitHub Actions.',
        ],
        techStackGroups: [
          { category: 'Backend & Security', items: ['Java', 'Spring Boot 2.7.14', 'Spring Security', 'OAuth2 & JWT'] },
          { category: 'Data & Async', items: ['PostgreSQL', 'Spring Data JPA', 'Apache Kafka', 'WebSocket'] },
          { category: 'Integrations & Ops', items: ['ZXing (QRIS)', 'OpenAPI / Swagger', 'Docker', 'GitHub Actions'] },
        ],
        technicalDetails: [
          {
            title: 'Bootcamp Team Context',
            content:
              'Developed as a collaborative final team project during SYNRGY Academy & BCA rather than a solo commercial production system. Reflects shared team engineering across auth, account, transfer, QRIS, and notification modules.',
          },
          {
            title: 'Verified Repository Modules',
            content:
              'Repository (122 files) includes Auth, Rekening, Action, Mutasi, Qris, Notification, User, Bca, and FileStorage controllers alongside GlobalExceptionHandlers, DatabaseSeeder, OAuth2 configs, and Docker Compose.',
          },
        ],
      },
      id: {
        tagline: 'Backend core banking proyek akhir tim bootcamp SYNRGY Academy & BCA',
        contextLabel: 'Proyek Tim Bootcamp · SYNRGY Academy & BCA',
        shortSummary:
          'Backend core banking kolaboratif tim bootcamp yang mencakup autentikasi OAuth2/JWT, rekening, transfer, QRIS, mutasi, PostgreSQL, dan Apache Kafka.',
        overview:
          'Aplikasi backend core banking kolaboratif yang dibangun sebagai proyek akhir tim di SYNRGY Academy & BCA. Mencakup autentikasi, pengelolaan rekening, transfer, pembayaran QRIS, riwayat mutasi, dan notifikasi.',
        highlights: [
          'Dibangun secara kolaboratif bersama tim bootcamp lintas fungsi (finalProject_synrgy) menggunakan Java, Spring Boot 2.7.14, Spring Data JPA, dan PostgreSQL.',
          'Mengamankan rute dengan Spring Security, OAuth2 authorization/resource server, konversi token JWT, dan pemetaan peran/rute.',
          'Mengimplementasikan controller untuk Auth/OTP, rekening, transfer & cek saldo (Action), riwayat mutasi, QRIS (ZXing), dan notifikasi.',
          'Mengintegrasikan Apache Kafka (spring-kafka), WebSocket, notifikasi email, OpenAPI/Swagger UI, Docker Compose, dan GitHub Actions.',
        ],
        techStackGroups: [
          { category: 'Backend & Keamanan', items: ['Java', 'Spring Boot 2.7.14', 'Spring Security', 'OAuth2 & JWT'] },
          { category: 'Data & Asinkron', items: ['PostgreSQL', 'Spring Data JPA', 'Apache Kafka', 'WebSocket'] },
          { category: 'Integrasi & Ops', items: ['ZXing (QRIS)', 'OpenAPI / Swagger', 'Docker', 'GitHub Actions'] },
        ],
        technicalDetails: [
          {
            title: 'Konteks Proyek Tim Bootcamp',
            content:
              'Dikembangkan sebagai proyek akhir tim kolaboratif pada program SYNRGY Academy & BCA, bukan sistem produksi komersial individu. Mencerminkan kontribusi bersama tim lintas modul autentikasi, rekening, transfer, QRIS, dan notifikasi.',
          },
          {
            title: 'Modul Repositori Terverifikasi',
            content:
              'Repositori (122 file) mencakup controller Auth, Rekening, Action, Mutasi, Qris, Notification, User, Bca, dan FileStorage beserta GlobalExceptionHandlers, DatabaseSeeder, konfigurasi OAuth2, dan Docker Compose.',
          },
        ],
      },
    },
  },
];

export function getFeaturedProjects(): ProjectShowcaseMeta[] {
  return PROJECTS_SHOWCASE.filter((project) => project.tier === 'featured').sort(
    (a, b) => a.order - b.order
  );
}

export function getProjectMetaById(id: string): ProjectShowcaseMeta | undefined {
  return PROJECTS_SHOWCASE.find((project) => project.id === id);
}
