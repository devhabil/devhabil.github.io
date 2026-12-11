import type { Locale } from '../i18n/config';
import type { ProjectId } from './projects';

export interface DiagramNode {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  variant?: 'default' | 'primary' | 'planned';
  label: Record<Locale, string>;
  sublabel: Record<Locale, string>;
  detail: Record<Locale, string>;
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: Record<Locale, string>;
  planned?: boolean;
}

export interface ProjectDiagram {
  projectId: ProjectId;
  viewBoxWidth: number;
  viewBoxHeight: number;
  title: Record<Locale, string>;
  caption: Record<Locale, string>;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export const PROJECT_DIAGRAMS: Record<ProjectId, ProjectDiagram> = {
  'ai-development-workflow': {
    projectId: 'ai-development-workflow',
    viewBoxWidth: 960,
    viewBoxHeight: 344,
    title: {
      en: 'Three-Layer Governance & Adapter Architecture',
      id: 'Arsitektur Tata Kelola Tiga Lapis & Adapter',
    },
    caption: {
      en: 'Core policies govern portable Layer 2 workflows; Antigravity CLI is runtime-verified while Codex and Claude adapters are statically validated.',
      id: 'Kebijakan inti mengatur alur kerja Layer 2; Antigravity CLI terverifikasi runtime sementara adapter Codex dan Claude tervalidasi statis.',
    },
    nodes: [
      {
        id: 'layer1',
        x: 28,
        y: 32,
        width: 268,
        height: 108,
        variant: 'primary',
        label: { en: 'Layer 1 · Universal Core', id: 'Layer 1 · Universal Core' },
        sublabel: { en: 'core/ (<= 24 KB budget)', id: 'core/ (batas <= 24 KB)' },
        detail: {
          en: 'Six tool-neutral Markdown specifications defining 6-tier precedence, safety invariants, engineering standards, context continuity, and operating modes.',
          id: 'Enam spesifikasi Markdown netral alat yang menetapkan hierarki 6 tingkat, invarian keamanan, standar rekayasa, kontinuitas konteks, dan mode operasi.',
        },
      },
      {
        id: 'layer2',
        x: 346,
        y: 32,
        width: 268,
        height: 108,
        variant: 'default',
        label: { en: 'Layer 2 · Portable SDLC', id: 'Layer 2 · SDLC Portabel' },
        sublabel: { en: '8 Skills · 7 Agents · Templates', id: '8 Skill · 7 Agen · Template' },
        detail: {
          en: 'Composable workflows, prompt templates, role blueprints (orchestrator, architect, implementer, reviewers, mentor, test-engineer), and language profiles.',
          id: 'Alur kerja komposabel, template prompt, cetak biru peran (orchestrator, architect, implementer, reviewer, mentor, test-engineer), dan profil bahasa.',
        },
      },
      {
        id: 'layer3',
        x: 664,
        y: 32,
        width: 268,
        height: 108,
        variant: 'default',
        label: { en: 'Layer 3 · Thin Adapters', id: 'Layer 3 · Adapter Tipis' },
        sublabel: { en: 'Antigravity Live · 2 Static CLIs', id: 'Antigravity Live · 2 CLI Statis' },
        detail: {
          en: 'Zero-copy manifests binding Antigravity CLI (runtime-verified on Windows 10) plus thin Codex CLI and Claude Code adapters (documentation & static config validated only).',
          id: 'Manifes zero-copy untuk Antigravity CLI (terverifikasi runtime di Windows 10) serta adapter tipis Codex CLI dan Claude Code (terverifikasi dokumentasi & konfigurasi statis).',
        },
      },
      {
        id: 'guard',
        x: 154,
        y: 212,
        width: 300,
        height: 96,
        variant: 'primary',
        label: { en: 'PreToolUse Secret Guard', id: 'PreToolUse Secret Guard' },
        sublabel: { en: 'agy-secret-guard.ps1 (Fail-Closed)', id: 'agy-secret-guard.ps1 (Fail-Closed)' },
        detail: {
          en: 'Intercepts file and shell calls before execution, blocking .env files, private keys, credential stores, and token-dumping commands while keeping manual approval intact.',
          id: 'Mencegat pemanggilan file dan shell sebelum eksekusi, memblokir .env, kunci privat, penyimpanan kredensial, dan perintah dump token tanpa melemahkan persetujuan manual.',
        },
      },
      {
        id: 'ci',
        x: 506,
        y: 212,
        width: 300,
        height: 96,
        variant: 'default',
        label: { en: 'Installer & Redacted Scan', id: 'Installer & Pemindaian Teredaksi' },
        sublabel: { en: 'install-framework · scan-secrets', id: 'install-framework · scan-secrets' },
        detail: {
          en: 'Dry-run-by-default PowerShell adoption installer with SHA-256 verification and rollback, paired with fail-closed redacted Gitleaks scanning and GitHub Actions CI.',
          id: 'Installer adopsi PowerShell dry-run-by-default dengan verifikasi SHA-256 dan rollback, dipadukan pemindaian Gitleaks teredaksi fail-closed serta GitHub Actions CI.',
        },
      },
    ],
    edges: [
      { from: 'layer1', to: 'layer2', label: { en: 'Governs', id: 'Mengatur' } },
      { from: 'layer2', to: 'layer3', label: { en: 'Zero-Copy', id: 'Zero-Copy' } },
      { from: 'layer2', to: 'guard', label: { en: 'Enforce', id: 'Pengaman' } },
      { from: 'layer3', to: 'ci', label: { en: 'Adopt & CI', id: 'Adopsi & CI' } },
    ],
  },
  'stockcore-api': {
    projectId: 'stockcore-api',
    viewBoxWidth: 960,
    viewBoxHeight: 344,
    title: {
      en: 'Go HTTP Layered Architecture (Implemented vs. Planned)',
      id: 'Arsitektur HTTP Go Berlapis (Terimplementasi vs. Direncanakan)',
    },
    caption: {
      en: 'Solid nodes represent implemented components in main; dashed nodes represent planned roadmap additions.',
      id: 'Node solid menunjukkan komponen terimplementasi di main; node putus-putus menunjukkan item roadmap yang masih direncanakan.',
    },
    nodes: [
      {
        id: 'router',
        x: 24,
        y: 36,
        width: 204,
        height: 104,
        variant: 'primary',
        label: { en: 'Chi v5 & Middleware', id: 'Chi v5 & Middleware' },
        sublabel: { en: 'ReqID · Redacted slog · 10s', id: 'ReqID · slog Redaksi · 10d' },
        detail: {
          en: 'Routes /health and /api/v1/products with request ID, structured JSON logging (headers/query/body excluded), panic recovery, 10s request timeout, and 5s ReadHeaderTimeout.',
          id: 'Mengarahkan /health dan /api/v1/products dengan request ID, logging JSON terstruktur (tanpa header/query/body), panic recovery, timeout 10 detik, dan ReadHeaderTimeout 5 detik.',
        },
      },
      {
        id: 'handler',
        x: 260,
        y: 36,
        width: 204,
        height: 104,
        variant: 'default',
        label: { en: 'Product Handler', id: 'Product Handler' },
        sublabel: { en: 'Strict JSON <= 1 MiB · UUID', id: 'JSON Ketat <= 1 MiB · UUID' },
        detail: {
          en: 'Validates UUID path parameters, pagination rules, strict JSON payloads (rejects unknown fields & trailing objects), and maps errors cleanly (400/404/409/413/500).',
          id: 'Memvalidasi parameter UUID, aturan paginasi, payload JSON ketat (menolak field tak dikenal & objek ganda), serta memetakan error dengan rapi (400/404/409/413/500).',
        },
      },
      {
        id: 'service',
        x: 496,
        y: 36,
        width: 204,
        height: 104,
        variant: 'default',
        label: { en: 'Product Service', id: 'Product Service' },
        sublabel: { en: 'Domain Validation', id: 'Validasi Domain' },
        detail: {
          en: 'Enforces SKU, name, description clearing, price >= 0, and stock bounds before calling repository interfaces.',
          id: 'Menegakkan aturan SKU, nama, pengosongan deskripsi, harga >= 0, dan batas stok sebelum memanggil antarmuka repositori.',
        },
      },
      {
        id: 'repo',
        x: 732,
        y: 36,
        width: 204,
        height: 104,
        variant: 'primary',
        label: { en: 'pgxpool & PostgreSQL', id: 'pgxpool & PostgreSQL' },
        sublabel: { en: 'Raw SQL · Atomic UPDATE', id: 'Raw SQL · UPDATE Atomik' },
        detail: {
          en: 'Parameterized raw SQL over pgxpool (max 10 connections, startup Ping check, graceful Close). Atomic PATCH via UPDATE ... RETURNING and hard DELETE via RowsAffected.',
          id: 'Raw SQL berparameter lewat pgxpool (maks 10 koneksi, cek Ping startup, Close teratur). PATCH atomik via UPDATE ... RETURNING dan DELETE via RowsAffected.',
        },
      },
      {
        id: 'planned-jwt',
        x: 154,
        y: 214,
        width: 300,
        height: 92,
        variant: 'planned',
        label: { en: 'Planned · JWT Auth', id: 'Direncanakan · JWT Auth' },
        sublabel: { en: 'Not implemented yet', id: 'Belum diimplementasikan' },
        detail: {
          en: 'Planned authentication middleware for protecting write and delete endpoints. Current endpoints are unauthenticated.',
          id: 'Middleware autentikasi terencana untuk melindungi endpoint tulis dan hapus. Endpoint saat ini belum terautentikasi.',
        },
      },
      {
        id: 'planned-redis',
        x: 506,
        y: 214,
        width: 300,
        height: 92,
        variant: 'planned',
        label: { en: 'Planned · Redis, Docker & CI', id: 'Direncanakan · Redis, Docker & CI' },
        sublabel: { en: 'Not implemented yet', id: 'Belum diimplementasikan' },
        detail: {
          en: 'Planned Redis caching layer, Docker packaging, and CI/CD pipeline tracked transparently on the project roadmap.',
          id: 'Lapisan caching Redis, kemasan Docker, dan pipeline CI/CD yang tercatat jujur pada roadmap proyek.',
        },
      },
    ],
    edges: [
      { from: 'router', to: 'handler', label: { en: 'HTTP', id: 'HTTP' } },
      { from: 'handler', to: 'service', label: { en: 'DTO', id: 'DTO' } },
      { from: 'service', to: 'repo', label: { en: 'SQL', id: 'SQL' } },
      { from: 'planned-jwt', to: 'router', label: { en: 'Roadmap', id: 'Roadmap' }, planned: true },
      { from: 'service', to: 'planned-redis', label: { en: 'Roadmap', id: 'Roadmap' }, planned: true },
    ],
  },
  'devhabil-github-io': {
    projectId: 'devhabil-github-io',
    viewBoxWidth: 960,
    viewBoxHeight: 344,
    title: {
      en: 'Static Bilingual Architecture & Deployment Flow',
      id: 'Arsitektur Statis Dwibahasa & Alur Deploy',
    },
    caption: {
      en: 'Typed bilingual modules and Content Collections compile into static HTML, inline SVG, and SEO artifacts deployed to GitHub Pages.',
      id: 'Modul dwibahasa bertipe ketat dan Content Collections dikompilasi menjadi HTML statis, SVG inline, dan artefak SEO ke GitHub Pages.',
    },
    nodes: [
      {
        id: 'sources',
        x: 28,
        y: 32,
        width: 268,
        height: 108,
        variant: 'default',
        label: { en: 'Typed Data & Collections', id: 'Data Bertipe & Koleksi' },
        sublabel: { en: 'profile.ts · Zod Markdown', id: 'profile.ts · Markdown Zod' },
        detail: {
          en: 'Centralized EN/ID profile data, project showcase metadata, diagram specs, and Zod-validated Content Collections with fail-closed article draft isolation.',
          id: 'Data profil EN/ID terpusat, metadata showcase proyek, spesifikasi diagram, serta Content Collections bervalidasi Zod dengan isolasi draft fail-closed.',
        },
      },
      {
        id: 'astro',
        x: 346,
        y: 32,
        width: 268,
        height: 108,
        variant: 'primary',
        label: { en: 'Astro 7 + Tailwind v4', id: 'Astro 7 + Tailwind v4' },
        sublabel: { en: 'Static HTML & Inline SVG', id: 'HTML Statis & SVG Inline' },
        detail: {
          en: 'Generates static EN (/) and ID (/id/) routes, hybrid project tabs, inline SVG diagrams, XSS-escaped JSON-LD, hreflang alternates, and sitemap.xml.',
          id: 'Menghasilkan rute statis EN (/) dan ID (/id/), tab proyek hibrida, diagram SVG inline, JSON-LD aman XSS, alternatif hreflang, dan sitemap.xml.',
        },
      },
      {
        id: 'pages',
        x: 664,
        y: 32,
        width: 268,
        height: 108,
        variant: 'default',
        label: { en: 'GitHub Actions → Pages', id: 'GitHub Actions → Pages' },
        sublabel: { en: 'Automated Static Hosting', id: 'Hosting Statis Otomatis' },
        detail: {
          en: 'Workflow builds ./dist on Node 22 and deploys static assets to devhabil.github.io without server runtime exposure.',
          id: 'Alur kerja membangun ./dist pada Node 22 dan men-deploy aset statis ke devhabil.github.io tanpa eksposur runtime server.',
        },
      },
      {
        id: 'gh-fetch',
        x: 154,
        y: 212,
        width: 300,
        height: 96,
        variant: 'default',
        label: { en: 'GitHub Activity Parser', id: 'Parser Aktivitas GitHub' },
        sublabel: { en: 'No Client Token · Fallback', id: 'Tanpa Token Klien · Fallback' },
        detail: {
          en: 'Reads public contribution dates and levels with strict content-type, payload-size, and calendar validation, rendering a clean fallback if unavailable.',
          id: 'Membaca tanggal dan level kontribusi publik dengan validasi tipe konten, ukuran payload, dan tanggal kalender, serta fallback bersih jika tidak tersedia.',
        },
      },
      {
        id: 'a11y',
        x: 506,
        y: 212,
        width: 300,
        height: 96,
        variant: 'primary',
        label: { en: 'Progressive Native JS', id: 'JS Native Progresif' },
        sublabel: { en: 'Theme · Tabs · Keyboard', id: 'Tema · Tab · Keyboard' },
        detail: {
          en: 'Small native scripts enhance theme persistence, keyboard tab switching, and SVG node inspection while keeping full readability when JS is disabled.',
          id: 'Skrip native ringan meningkatkan persistensi tema, perpindahan tab keyboard, dan inspeksi node SVG tanpa mengurangi keterbacaan saat JS nonaktif.',
        },
      },
    ],
    edges: [
      { from: 'sources', to: 'astro', label: { en: 'Compile', id: 'Kompilasi' } },
      { from: 'gh-fetch', to: 'astro', label: { en: 'Activity', id: 'Aktivitas' } },
      { from: 'astro', to: 'pages', label: { en: 'Deploy', id: 'Deploy' } },
      { from: 'astro', to: 'a11y', label: { en: 'Enhance', id: 'Interaksi' } },
    ],
  },
  'fmcg-demand-forecasting': {
    projectId: 'fmcg-demand-forecasting',
    viewBoxWidth: 960,
    viewBoxHeight: 344,
    title: {
      en: 'End-to-End Demand Forecasting & (s, S) Restock Pipeline',
      id: 'Pipeline End-to-End Demand Forecasting & Optimasi Restock (s, S)',
    },
    caption: {
      en: 'Leakage-free PostgreSQL window features feed chronological ML benchmarking, SHAP explainability, (s, S) restock optimization, and a < 768 MB FastAPI container.',
      id: 'Fitur window PostgreSQL bebas leakage mengalir ke pemodelan ML kronologis, interpretabilitas SHAP, optimasi restock (s, S), dan kontainer FastAPI < 768 MB.',
    },
    nodes: [
      {
        id: 'warehouse',
        x: 24,
        y: 36,
        width: 204,
        height: 104,
        variant: 'primary',
        label: { en: 'PostgreSQL & SQL', id: 'PostgreSQL & SQL' },
        sublabel: { en: 'Star Schema · 49 Features', id: 'Star Schema · 49 Fitur' },
        detail: {
          en: 'Star schema storing 54,825 daily transactions across 15 SKUs and 5 Indonesian regions. Analytical CTEs with ROWS BETWEEN N PRECEDING AND 1 PRECEDING engineer 49 leakage-free features capturing payday, weekend, Ramadan, and promo elasticity.',
          id: 'Star schema menyimpan 54.825 transaksi harian pada 15 SKU dan 5 wilayah Indonesia. CTE analitik dengan ROWS BETWEEN N PRECEDING AND 1 PRECEDING membentuk 49 fitur bebas leakage untuk efek payday, akhir pekan, Ramadan, dan elastisitas promo.',
        },
      },
      {
        id: 'ml-pipeline',
        x: 260,
        y: 36,
        width: 204,
        height: 104,
        variant: 'default',
        label: { en: 'ML Training Pipeline', id: 'Pipeline Pelatihan ML' },
        sublabel: { en: 'Ridge · LightGBM · XGBoost', id: 'Ridge · LightGBM · XGBoost' },
        detail: {
          en: 'Benchmarks Ridge, LightGBM, and XGBoost using 3-fold chronological TimeSeriesSplit against a SQL 7-Day Moving Average baseline, achieving 20.18% validation WMAPE (+19.52% improvement).',
          id: 'Membandingkan Ridge, LightGBM, dan XGBoost dengan 3-fold chronological TimeSeriesSplit terhadap baseline SQL 7-Day Moving Average, mencapai 20,18% validation WMAPE (peningkatan +19,52%).',
        },
      },
      {
        id: 'inventory',
        x: 496,
        y: 36,
        width: 204,
        height: 104,
        variant: 'default',
        label: { en: '(s, S) Restock Engine', id: 'Mesin Restock (s, S)' },
        sublabel: { en: '95% SL · Safety Stock/ROP', id: '95% SL · Safety Stock/ROP' },
        detail: {
          en: 'Translates multi-SKU demand forecasts into automated 95% service-level Safety Stock, Reorder Point (ROP), and Recommended Order Quantity (ROQ) decisions under an (s, S) inventory policy.',
          id: 'Mengubah prediksi permintaan multi-SKU menjadi keputusan otomatis Safety Stock (95% service level), Reorder Point (ROP), dan Recommended Order Quantity (ROQ) berbasis kebijakan inventori (s, S).',
        },
      },
      {
        id: 'serving-api',
        x: 732,
        y: 36,
        width: 204,
        height: 104,
        variant: 'primary',
        label: { en: 'FastAPI & Docker', id: 'FastAPI & Docker' },
        sublabel: { en: 'CPU-Only · < 768 MB RAM', id: 'CPU-Only · < 768 MB RAM' },
        detail: {
          en: 'Containerized FastAPI inference and restock recommendation API engineered for CPU-only production deployment under a 768 MB container memory footprint.',
          id: 'API inferensi dan rekomendasi restock berbasis FastAPI terkontainerisasi yang dirancang untuk produksi CPU-only dengan jejak memori kontainer < 768 MB RAM.',
        },
      },
      {
        id: 'shap',
        x: 154,
        y: 214,
        width: 300,
        height: 92,
        variant: 'default',
        label: { en: 'SHAP Explainability', id: 'Interpretabilitas SHAP' },
        sublabel: { en: 'TreeExplainer · Demand Drivers', id: 'TreeExplainer · Faktor Bisnis' },
        detail: {
          en: 'SHAP TreeExplainer quantifies feature attributions across promotional lifts, payday cycles, and Ramadan peaks so supply chain and commercial teams can audit forecast drivers.',
          id: 'SHAP TreeExplainer mengkuantifikasi kontribusi fitur pada lonjakan promo, siklus payday, dan puncak Ramadan agar tim supply chain serta komersial dapat mengaudit faktor pendorong prediksi.',
        },
      },
      {
        id: 'monitoring',
        x: 506,
        y: 214,
        width: 300,
        height: 92,
        variant: 'default',
        label: { en: 'Drift Monitor & Power BI', id: 'Pantau Drift & Power BI' },
        sublabel: { en: 'Drift Alerts · BI-Ready', id: 'Deteksi Drift · Siap BI' },
        detail: {
          en: 'Monitors forecast and feature drift over time while exposing structured demand and restock outputs ready for Power BI supply chain reporting.',
          id: 'Memantau drift prediksi dan fitur dari waktu ke waktu sekaligus menyediakan keluaran permintaan dan restock terstruktur yang siap diintegrasikan ke Power BI.',
        },
      },
    ],
    edges: [
      { from: 'warehouse', to: 'ml-pipeline', label: { en: '49 Features', id: '49 Fitur' } },
      { from: 'ml-pipeline', to: 'inventory', label: { en: 'Forecast', id: 'Prediksi' } },
      { from: 'inventory', to: 'serving-api', label: { en: 'ROP / ROQ', id: 'ROP / ROQ' } },
      { from: 'ml-pipeline', to: 'shap', label: { en: 'SHAP', id: 'SHAP' } },
      { from: 'serving-api', to: 'monitoring', label: { en: 'Drift & BI', id: 'Drift & BI' } },
    ],
  },
  orgsync: {
    projectId: 'orgsync',
    viewBoxWidth: 960,
    viewBoxHeight: 336,
    title: {
      en: 'Three-Service Eureka & OpenFeign Topology',
      id: 'Topologi Tiga Layanan Eureka & OpenFeign',
    },
    caption: {
      en: 'Matches the three Maven services present in devhabil/OrgSync: registry-service, employee-service, and department-service.',
      id: 'Sesuai dengan tiga layanan Maven di devhabil/OrgSync: registry-service, employee-service, dan department-service.',
    },
    nodes: [
      {
        id: 'client',
        x: 28,
        y: 36,
        width: 196,
        height: 104,
        variant: 'default',
        label: { en: 'HTTP Client', id: 'Klien HTTP' },
        sublabel: { en: 'REST Requests', id: 'Permintaan REST' },
        detail: {
          en: 'Calls employee-service or department-service REST controllers directly.',
          id: 'Memanggil REST controller pada employee-service atau department-service secara langsung.',
        },
      },
      {
        id: 'employee',
        x: 284,
        y: 36,
        width: 284,
        height: 104,
        variant: 'primary',
        label: { en: 'employee-service', id: 'employee-service' },
        sublabel: { en: 'Spring Boot 4.1 · OpenFeign · MySQL', id: 'Spring Boot 4.1 · OpenFeign · MySQL' },
        detail: {
          en: 'Manages Employee entities in MySQL and calls department-service via OpenFeign APIClient to return combined ApiResponseDto records.',
          id: 'Mengelola entitas Employee di MySQL dan memanggil department-service via OpenFeign APIClient untuk mengembalikan ApiResponseDto gabungan.',
        },
      },
      {
        id: 'department',
        x: 648,
        y: 36,
        width: 284,
        height: 104,
        variant: 'primary',
        label: { en: 'department-service', id: 'department-service' },
        sublabel: { en: 'Spring Boot 4.1 · JPA · MySQL', id: 'Spring Boot 4.1 · JPA · MySQL' },
        detail: {
          en: 'Owns Department entities and exposes department lookup and creation endpoints backed by Spring Data JPA and MySQL.',
          id: 'Mengelola entitas Department serta menyediakan endpoint pencarian dan pembuatan departemen berbasis Spring Data JPA dan MySQL.',
        },
      },
      {
        id: 'eureka',
        x: 330,
        y: 208,
        width: 300,
        height: 92,
        variant: 'default',
        label: { en: 'registry-service', id: 'registry-service' },
        sublabel: { en: 'Netflix Eureka Server', id: 'Server Netflix Eureka' },
        detail: {
          en: 'Central service registry where both employee-service and department-service register instances for logical service discovery.',
          id: 'Registri layanan terpusat tempat employee-service dan department-service mendaftarkan instansinya untuk penemuan layanan secara logis.',
        },
      },
    ],
    edges: [
      { from: 'client', to: 'employee', label: { en: 'REST', id: 'REST' } },
      { from: 'employee', to: 'department', label: { en: 'OpenFeign', id: 'OpenFeign' } },
      { from: 'employee', to: 'eureka', label: { en: 'Register', id: 'Daftar' } },
      { from: 'department', to: 'eureka', label: { en: 'Register', id: 'Daftar' } },
    ],
  },
  'workforce-api': {
    projectId: 'workforce-api',
    viewBoxWidth: 960,
    viewBoxHeight: 236,
    title: {
      en: 'Layered Spring Boot REST API Request Flow',
      id: 'Alur Permintaan REST API Spring Boot Berlapis',
    },
    caption: {
      en: 'Clean separation between REST controllers, service workflows, ModelMapper DTO mapping, and Spring Data JPA repositories.',
      id: 'Pemisahan rapi antara REST controller, logika service, pemetaan DTO ModelMapper, dan repositori Spring Data JPA.',
    },
    nodes: [
      {
        id: 'controllers',
        x: 24,
        y: 66,
        width: 204,
        height: 108,
        variant: 'primary',
        label: { en: 'REST Controllers', id: 'REST Controller' },
        sublabel: { en: '/departments · /employees', id: '/departments · /employees' },
        detail: {
          en: 'DepartmentController and EmployeeController expose CRUD endpoints returning DTO payloads instead of raw JPA entities.',
          id: 'DepartmentController dan EmployeeController menyediakan endpoint CRUD yang mengembalikan payload DTO, bukan entitas JPA mentah.',
        },
      },
      {
        id: 'service',
        x: 260,
        y: 66,
        width: 204,
        height: 108,
        variant: 'default',
        label: { en: 'Service & Exceptions', id: 'Service & Exception' },
        sublabel: { en: 'BadRequest · NotFound', id: 'BadRequest · NotFound' },
        detail: {
          en: 'DepartmentServiceImpl and EmployeeServiceImpl implement business logic and throw BadRequestException or ResourceNotFoundException.',
          id: 'DepartmentServiceImpl dan EmployeeServiceImpl menjalankan logika bisnis serta melempar BadRequestException atau ResourceNotFoundException.',
        },
      },
      {
        id: 'mapper',
        x: 496,
        y: 66,
        width: 204,
        height: 108,
        variant: 'default',
        label: { en: 'DTO Mapping', id: 'Pemetaan DTO' },
        sublabel: { en: 'ModelMapper 3.2.0', id: 'ModelMapper 3.2.0' },
        detail: {
          en: 'Converts between DepartmentDto / EmployeeDto and persistence entities while decoupling API contracts from table schemas.',
          id: 'Mengonversi antara DepartmentDto / EmployeeDto dan entitas persistensi sambil memisahkan kontrak API dari skema tabel.',
        },
      },
      {
        id: 'mysql',
        x: 732,
        y: 66,
        width: 204,
        height: 108,
        variant: 'primary',
        label: { en: 'JPA & MySQL', id: 'JPA & MySQL' },
        sublabel: { en: 'Spring Data JPA', id: 'Spring Data JPA' },
        detail: {
          en: 'DepartmentRepository and EmployeeRepository persist relational records in MySQL via Hibernate / Spring Data JPA.',
          id: 'DepartmentRepository dan EmployeeRepository menyimpan data relasional di MySQL melalui Hibernate / Spring Data JPA.',
        },
      },
    ],
    edges: [
      { from: 'controllers', to: 'service', label: { en: 'DTO', id: 'DTO' } },
      { from: 'service', to: 'mapper', label: { en: 'Map', id: 'Peta' } },
      { from: 'mapper', to: 'mysql', label: { en: 'Entity', id: 'Entitas' } },
    ],
  },
  'satu-banking': {
    projectId: 'satu-banking',
    viewBoxWidth: 960,
    viewBoxHeight: 344,
    title: {
      en: 'Bootcamp Team Core Banking Backend Architecture',
      id: 'Arsitektur Backend Core Banking (Proyek Tim Bootcamp)',
    },
    caption: {
      en: 'SYNRGY Academy & BCA collaborative final project combining OAuth2/JWT security, core banking services, PostgreSQL, and async channels.',
      id: 'Proyek akhir kolaboratif tim SYNRGY Academy & BCA yang memadukan keamanan OAuth2/JWT, layanan core banking, PostgreSQL, dan kanal asinkron.',
    },
    nodes: [
      {
        id: 'security',
        x: 28,
        y: 32,
        width: 252,
        height: 108,
        variant: 'primary',
        label: { en: 'Spring Security & OAuth2', id: 'Spring Security & OAuth2' },
        sublabel: { en: 'Auth/Resource Server · JWT', id: 'Auth/Resource Server · JWT' },
        detail: {
          en: 'OAuth2 authorization and resource server configuration with JWT access tokens, role-path access control, and CORS configuration.',
          id: 'Konfigurasi OAuth2 authorization dan resource server dengan token JWT, kontrol akses berbasis peran/rute, serta konfigurasi CORS.',
        },
      },
      {
        id: 'controllers',
        x: 340,
        y: 32,
        width: 280,
        height: 108,
        variant: 'default',
        label: { en: 'Banking Domain Modules', id: 'Modul Domain Perbankan' },
        sublabel: { en: 'Auth · Rekening · Transfer · QRIS', id: 'Auth · Rekening · Transfer · QRIS' },
        detail: {
          en: 'Controllers and services for Auth/OTP, Rekening, Action (transfer, balance, QRIS pay), Mutasi, Qris (ZXing), Notification, and User management.',
          id: 'Controller dan service untuk Auth/OTP, Rekening, Action (transfer, saldo, bayar QRIS), Mutasi, Qris (ZXing), Notification, dan manajemen pengguna.',
        },
      },
      {
        id: 'postgres',
        x: 680,
        y: 32,
        width: 252,
        height: 108,
        variant: 'primary',
        label: { en: 'PostgreSQL & JPA', id: 'PostgreSQL & JPA' },
        sublabel: { en: 'Entities · Repositories · Seeder', id: 'Entitas · Repositori · Seeder' },
        detail: {
          en: 'Stores OAuth2 users/roles/clients, accounts (Rekening), transactions, QRIS records, vendors, and notifications with Spring Data JPA and DatabaseSeeder.',
          id: 'Menyimpan user/role/client OAuth2, rekening, transaksi, data QRIS, vendor, dan notifikasi melalui Spring Data JPA dan DatabaseSeeder.',
        },
      },
      {
        id: 'async',
        x: 154,
        y: 212,
        width: 300,
        height: 96,
        variant: 'default',
        label: { en: 'Kafka · WebSocket · Mail', id: 'Kafka · WebSocket · Email' },
        sublabel: { en: 'Events & Notifications', id: 'Event & Notifikasi' },
        detail: {
          en: 'Supports asynchronous messaging via spring-kafka, real-time updates via WebSocketConfiguration, and OTP/email templates via spring-boot-starter-mail.',
          id: 'Mendukung pesan asinkron lewat spring-kafka, pembaruan real-time lewat WebSocketConfiguration, serta OTP/template email lewat spring-boot-starter-mail.',
        },
      },
      {
        id: 'ops',
        x: 506,
        y: 212,
        width: 300,
        height: 96,
        variant: 'default',
        label: { en: 'OpenAPI & Docker Packaging', id: 'OpenAPI & Kemasan Docker' },
        sublabel: { en: 'Swagger · Compose · Actions', id: 'Swagger · Compose · Actions' },
        detail: {
          en: 'Includes OpenAPI/Swagger documentation, Dockerfile, compose.yaml, GlobalExceptionHandlers, and GitHub Actions deployment workflow.',
          id: 'Menyertakan dokumentasi OpenAPI/Swagger, Dockerfile, compose.yaml, GlobalExceptionHandlers, serta alur kerja deploy GitHub Actions.',
        },
      },
    ],
    edges: [
      { from: 'security', to: 'controllers', label: { en: 'JWT', id: 'JWT' } },
      { from: 'controllers', to: 'postgres', label: { en: 'JPA', id: 'JPA' } },
      { from: 'controllers', to: 'async', label: { en: 'Events', id: 'Event' } },
      { from: 'controllers', to: 'ops', label: { en: 'Docs & Ops', id: 'Dok & Ops' } },
    ],
  },
};

export function getProjectDiagram(id: string): ProjectDiagram | undefined {
  return PROJECT_DIAGRAMS[id as ProjectId];
}
