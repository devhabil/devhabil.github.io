import type { Locale } from '../i18n/config';

export interface NavItem {
  key: 'home' | 'about' | 'projects' | 'open-source' | 'articles' | 'contact';
  label: string;
  href: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  type: string;
  period: string;
  statusBadge?: string;
  description: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  items: string[];
}

export interface ContactChannel {
  id: 'email' | 'linkedin' | 'github';
  label: string;
  value: string;
  href: string;
  hint: string;
  external: boolean;
}

export interface LocalizedProfileContent {
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    projectsTitle: string;
    projectsDescription: string;
    articlesTitle: string;
    articlesDescription: string;
    notFoundTitle: string;
    notFoundDescription: string;
  };
  accessibility: {
    skipToContent: string;
    backToHome: string;
    mainNavigation: string;
    mobileNavigation: string;
    toggleMenu: string;
    toggleTheme: string;
    switchToLight: string;
    switchToDark: string;
    languageSwitcher: string;
    primaryLanguagesLabel: string;
    projectTabsLabel: string;
    diagramNodesLabel: string;
  };
  nav: {
    items: NavItem[];
    resumeLabel: string;
    resumeShortLabel: string;
  };
  hero: {
    badge: string;
    role: string;
    primaryStatement: string;
    supportingStatement: string;
    primaryLanguages: string[];
    primaryCta: string;
    secondaryCta: string;
    resumeCta: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
  };
  experience: {
    eyebrow: string;
    title: string;
    description: string;
    items: ExperienceItem[];
  };
  skills: {
    eyebrow: string;
    title: string;
    description: string;
    categories: SkillCategory[];
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    viewAllProjects: string;
    readCaseStudy: string;
    readCaseStudySr: string;
    githubButton: string;
    githubAriaPrefix: string;
    backToProjects: string;
    viewOnGithub: string;
    viewLive: string;
    engineeringStack: string;
    engineeringHighlights: string;
    implementedHeading: string;
    plannedHeading: string;
    architectureHeading: string;
    diagramHint: string;
    diagramLegendSummary: string;
    technicalDetailsHeading: string;
    englishBodyNotice?: string;
    ctaTitle: string;
    ctaDescription: string;
    ctaButton: string;
    showcasePage: {
      title: string;
      description: string;
      jumpToCaseStudy: string;
    };
  };
  openSource: {
    eyebrow: string;
    title: string;
    description: string;
    externalHeading: string;
    viewPrLabel: string;
    relatedIssuePrefix: string;
    activityHeading: string;
    activityDescription: string;
    contributionsSuffix: string;
    updatedLabel: string;
    checkedLabel: string;
    periodLabel: string;
    lessLabel: string;
    moreLabel: string;
    unavailableTitle: string;
    unavailableDescription: string;
    viewGithubProfile: string;
  };
  articles: {
    title: string;
    description: string;
    backToArticles: string;
    readArticle: string;
    publishedOn: string;
    updatedOn: string;
    readingTimeSuffix: string;
    translationAvailable: string;
    emptyState: {
      title: string;
      description: string;
      browseProjectsCta: string;
      backHomeCta: string;
    };
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    channels: ContactChannel[];
  };
  footer: {
    rightsReserved: string;
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    backHomeCta: string;
  };
}

export const SITE_IDENTITY = {
  siteUrl: 'https://devhabil.github.io',
  fullName: 'Muhammad Habil Arifin',
  shortName: 'Muhammad Habil',
  initials: 'MH',
  jobTitle: 'Software Engineer',
  resumePath: '/resume.pdf',
  email: 'mhabilarifin1414@gmail.com',
  githubHandle: '@devhabil',
  githubUrl: 'https://github.com/devhabil',
  linkedinHandle: 'in/mhabilarifin',
  linkedinUrl: 'https://linkedin.com/in/mhabilarifin',
} as const;

export const PROFILE_CONTENT: Record<Locale, LocalizedProfileContent> = {
  en: {
    seo: {
      defaultTitle: `${SITE_IDENTITY.fullName} | Software Engineer`,
      defaultDescription:
        'Muhammad Habil Arifin — Software Engineer. Building software, solving problems, and engineering solutions across backend systems, software architecture, full-stack applications, and AI-assisted workflows.',
      projectsTitle: 'Projects',
      projectsDescription:
        'Selected software engineering projects by Muhammad Habil Arifin with architecture diagrams, categorized stacks, and repository case studies.',
      articlesTitle: 'Articles',
      articlesDescription:
        'Technical writing and engineering notes by Muhammad Habil Arifin on software architecture, backend systems, and AI-assisted development.',
      notFoundTitle: 'Page Not Found',
      notFoundDescription: 'The page you are looking for could not be found.',
    },
    accessibility: {
      skipToContent: 'Skip to main content',
      backToHome: 'Back to homepage',
      mainNavigation: 'Main navigation',
      mobileNavigation: 'Mobile navigation',
      toggleMenu: 'Toggle navigation menu',
      toggleTheme: 'Toggle color theme',
      switchToLight: 'Switch to light theme',
      switchToDark: 'Switch to dark theme',
      languageSwitcher: 'Select language',
      primaryLanguagesLabel: 'Primary programming languages',
      projectTabsLabel: 'Select a project',
      diagramNodesLabel: 'Inspect diagram components',
    },
    nav: {
      items: [
        { key: 'home', label: 'Home', href: '/' },
        { key: 'about', label: 'About', href: '/#about' },
        { key: 'projects', label: 'Projects', href: '/projects/' },
        { key: 'open-source', label: 'Open Source', href: '/#open-source' },
        { key: 'articles', label: 'Articles', href: '/articles/' },
        { key: 'contact', label: 'Contact', href: '/#contact' },
      ],
      resumeLabel: 'Download Resume',
      resumeShortLabel: 'Resume',
    },
    hero: {
      badge: 'Open to Software Engineering Opportunities',
      role: 'Software Engineer',
      primaryStatement: 'Building software. Solving problems. Engineering solutions.',
      supportingStatement:
        'Interested in backend systems, software architecture, full-stack applications, and AI-assisted engineering workflows.',
      primaryLanguages: ['Go', 'Python', 'TypeScript'],
      primaryCta: 'View Projects',
      secondaryCta: 'Contact Me',
      resumeCta: 'Download Resume',
    },
    about: {
      eyebrow: 'About',
      title: 'About Me',
      paragraphs: [
        'I am a Software Engineer with 2 years of professional experience building backend services, APIs, and business applications. I care about clear boundaries, normalized relational data models, and codebases that stay easy to reason about as requirements grow.',
        'Alongside day-to-day backend and full-stack work, I design structured AI-assisted development workflows—applying context engineering, explicit verification, and human-in-the-loop review so software stays reliable and auditable.',
      ],
    },
    experience: {
      eyebrow: 'Experience',
      title: 'Experience',
      description: 'Software engineering roles, independent delivery, and structured training.',
      items: [
        {
          role: 'Software Engineer',
          company: 'Freelance',
          type: 'Self-employed',
          period: 'September 2024 – Present',
          statusBadge: 'Active',
          description:
            'Develop software solutions tailored to application and business needs, including web applications, API integrations, and database systems. Focus on solving practical problems, designing maintainable software, and applying modern engineering practices.',
        },
        {
          role: 'Backend Developer',
          company: 'PT Bamiraci',
          type: 'Contract',
          period: 'Sep 2024 – Sep 2026',
          description:
            'Built backend services from scratch using Go and Gin to support core application workflows. Designed RESTful APIs, structured modular business logic with Clean Architecture, optimized SQL queries for reliable data access, and integrated RabbitMQ for asynchronous task processing.',
        },
        {
          role: 'Backend Java Trainee',
          company: 'SYNRGY Academy & BCA',
          type: 'Bootcamp',
          period: 'Mar 2024 – Aug 2024',
          description:
            'Collaborated on SATU Banking, a bootcamp team core banking backend project using Java Spring Boot. Implemented RESTful APIs, OAuth2 and JWT authentication, PostgreSQL persistence, and asynchronous event processing with Apache Kafka.',
        },
      ],
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Technical Skills',
      description: 'Core languages, tools, and engineering practices I work with.',
      categories: [
        {
          id: 'programming-languages',
          title: 'Programming Languages',
          items: ['Go', 'Python', 'TypeScript', 'SQL'],
        },
        {
          id: 'software-development',
          title: 'Software Development',
          items: ['RESTful APIs', 'Gin', 'React.js', 'Vue.js', 'Astro', 'Tailwind CSS'],
        },
        {
          id: 'database-messaging',
          title: 'Database & Messaging',
          items: ['PostgreSQL', 'MySQL', 'Redis', 'RabbitMQ', 'Apache Kafka'],
        },
        {
          id: 'software-architecture',
          title: 'Software Architecture',
          items: [
            'Clean Architecture',
            'Microservices',
            'API Design',
            'Relational Data Modeling',
            'Asynchronous Processing',
          ],
        },
        {
          id: 'devops-tooling',
          title: 'DevOps & Tooling',
          items: ['Docker', 'Git', 'GitHub Actions'],
        },
        {
          id: 'ai-assisted-development',
          title: 'AI-Assisted Development',
          items: [
            'Prompt Engineering',
            'Context Engineering',
            'Agent Skills',
            'Multi-Agent Orchestration',
            'SDLC Automation',
            'Human-in-the-Loop Governance',
          ],
        },
      ],
    },
    projects: {
      eyebrow: 'Projects',
      title: 'Selected Projects',
      description: 'Public repositories highlighting software architecture, backend systems, and workflow tooling.',
      viewAllProjects: 'View All Projects',
      readCaseStudy: 'Case Study',
      readCaseStudySr: 'Read case study:',
      githubButton: 'GitHub',
      githubAriaPrefix: 'View on GitHub:',
      backToProjects: 'Back to Projects',
      viewOnGithub: 'View on GitHub',
      viewLive: 'View Live',
      engineeringStack: 'Technology Stack',
      engineeringHighlights: 'Engineering Highlights',
      implementedHeading: 'Implemented',
      plannedHeading: 'Planned',
      architectureHeading: 'Architecture',
      diagramHint: 'Select a component or use arrow keys to inspect its role.',
      diagramLegendSummary: 'Component Reference',
      technicalDetailsHeading: 'Technical Details',
      ctaTitle: 'Want to discuss an engineering problem?',
      ctaDescription:
        'I build backend services, full-stack applications, and structured software architectures. Let us talk.',
      ctaButton: 'Contact Me',
      showcasePage: {
        title: 'Projects',
        description:
          'Public software projects with architecture diagrams, categorized stacks, and factual implementation notes.',
        jumpToCaseStudy: 'Read Full Case Study',
      },
    },
    openSource: {
      eyebrow: 'Open Source',
      title: 'Open Source & GitHub',
      description: 'Verified external contributions alongside public GitHub activity.',
      externalHeading: 'External Contributions',
      viewPrLabel: 'View PR',
      relatedIssuePrefix: 'Related upstream issue',
      activityHeading: 'GitHub Contributions',
      activityDescription: 'Public commit and repository activity for @devhabil.',
      contributionsSuffix: 'contributions in the last year',
      updatedLabel: 'Data updated',
      checkedLabel: 'Last checked',
      periodLabel: 'Period',
      lessLabel: 'Less',
      moreLabel: 'More',
      unavailableTitle: 'Contribution graph currently unavailable',
      unavailableDescription:
        'Recent contribution data could not be loaded right now. You can inspect live activity directly on GitHub.',
      viewGithubProfile: 'View Profile on GitHub',
    },
    articles: {
      title: 'Articles',
      description:
        'Notes on software engineering, backend architecture, and building structured AI development workflows.',
      backToArticles: 'Back to Articles',
      readArticle: 'Read Article',
      publishedOn: 'Published on',
      updatedOn: 'Updated on',
      readingTimeSuffix: 'min read',
      translationAvailable: 'Read in Bahasa Indonesia',
      emptyState: {
        title: 'No published articles yet',
        description:
          'Writing is currently in progress. Upcoming articles will share practical notes from real engineering projects and the journey of building an AI development workflow.',
        browseProjectsCta: 'View Projects',
        backHomeCta: 'Back to Home',
      },
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Get In Touch',
      description:
        'Open to software engineering roles, technical collaborations, and freelance projects. Email is the fastest way to reach me.',
      channels: [
        {
          id: 'email',
          label: 'Email',
          value: SITE_IDENTITY.email,
          href: `mailto:${SITE_IDENTITY.email}`,
          hint: 'For job offers & collaborations',
          external: false,
        },
        {
          id: 'linkedin',
          label: 'LinkedIn',
          value: SITE_IDENTITY.linkedinHandle,
          href: SITE_IDENTITY.linkedinUrl,
          hint: 'Professional profile & network',
          external: true,
        },
        {
          id: 'github',
          label: 'GitHub',
          value: SITE_IDENTITY.githubHandle,
          href: SITE_IDENTITY.githubUrl,
          hint: 'Code, projects & contributions',
          external: true,
        },
      ],
    },
    footer: {
      rightsReserved: 'All rights reserved.',
    },
    notFound: {
      code: '404',
      title: 'Page not found',
      description: 'The page you requested does not exist or may have been moved.',
      backHomeCta: 'Back to Homepage',
    },
  },
  id: {
    seo: {
      defaultTitle: `${SITE_IDENTITY.fullName} | Software Engineer`,
      defaultDescription:
        'Muhammad Habil Arifin — Software Engineer. Membangun perangkat lunak, memecahkan masalah, dan merekayasa solusi di bidang sistem backend, arsitektur perangkat lunak, aplikasi full-stack, serta alur kerja berbantuan AI.',
      projectsTitle: 'Proyek',
      projectsDescription:
        'Proyek rekayasa perangkat lunak pilihan oleh Muhammad Habil Arifin lengkap dengan diagram arsitektur, stack berkategori, dan studi kasus repositori.',
      articlesTitle: 'Artikel',
      articlesDescription:
        'Tulisan teknis dan catatan rekayasa oleh Muhammad Habil Arifin seputar arsitektur perangkat lunak, sistem backend, dan pengembangan berbantuan AI.',
      notFoundTitle: 'Halaman Tidak Ditemukan',
      notFoundDescription: 'Halaman yang Anda cari tidak ditemukan.',
    },
    accessibility: {
      skipToContent: 'Lewati ke konten utama',
      backToHome: 'Kembali ke beranda',
      mainNavigation: 'Navigasi utama',
      mobileNavigation: 'Navigasi seluler',
      toggleMenu: 'Buka atau tutup menu navigasi',
      toggleTheme: 'Ubah tema warna',
      switchToLight: 'Beralih ke tema terang',
      switchToDark: 'Beralih ke tema gelap',
      languageSwitcher: 'Pilih bahasa',
      primaryLanguagesLabel: 'Bahasa pemrograman utama',
      projectTabsLabel: 'Pilih proyek',
      diagramNodesLabel: 'Periksa komponen diagram',
    },
    nav: {
      items: [
        { key: 'home', label: 'Beranda', href: '/id/' },
        { key: 'about', label: 'Tentang', href: '/id/#about' },
        { key: 'projects', label: 'Proyek', href: '/id/projects/' },
        { key: 'open-source', label: 'Open Source', href: '/id/#open-source' },
        { key: 'articles', label: 'Artikel', href: '/id/articles/' },
        { key: 'contact', label: 'Kontak', href: '/id/#contact' },
      ],
      resumeLabel: 'Unduh CV',
      resumeShortLabel: 'CV',
    },
    hero: {
      badge: 'Terbuka untuk Peluang Software Engineering',
      role: 'Software Engineer',
      primaryStatement: 'Membangun perangkat lunak. Memecahkan masalah. Merekayasa solusi.',
      supportingStatement:
        'Tertarik pada sistem backend, arsitektur perangkat lunak, aplikasi full-stack, dan alur kerja rekayasa berbantuan AI.',
      primaryLanguages: ['Go', 'Python', 'TypeScript'],
      primaryCta: 'Lihat Proyek',
      secondaryCta: 'Hubungi Saya',
      resumeCta: 'Unduh CV',
    },
    about: {
      eyebrow: 'Tentang',
      title: 'Tentang Saya',
      paragraphs: [
        'Saya adalah Software Engineer dengan 2 tahun pengalaman profesional membangun layanan backend, API, dan aplikasi bisnis. Saya mengutamakan batas arsitektur yang jelas, model data relasional yang ternormalisasi, serta basis kode yang tetap mudah dipahami seiring berkembangnya kebutuhan.',
        'Di samping pekerjaan backend dan full-stack sehari-hari, saya merancang alur kerja pengembangan berbantuan AI yang terstruktur—menerapkan context engineering, verifikasi eksplisit, dan tinjauan human-in-the-loop agar perangkat lunak tetap andal dan dapat diaudit.',
      ],
    },
    experience: {
      eyebrow: 'Pengalaman',
      title: 'Pengalaman',
      description: 'Peran rekayasa perangkat lunak, proyek independen, dan pelatihan terstruktur.',
      items: [
        {
          role: 'Software Engineer',
          company: 'Freelance',
          type: 'Self-employed',
          period: 'September 2024 – Sekarang',
          statusBadge: 'Aktif',
          description:
            'Mengembangkan solusi perangkat lunak sesuai kebutuhan aplikasi dan bisnis, termasuk aplikasi web, integrasi API, dan sistem basis data. Berfokus pada pemecahan masalah, pengembangan perangkat lunak yang mudah dipelihara, serta penerapan praktik software engineering modern.',
        },
        {
          role: 'Backend Developer',
          company: 'PT Bamiraci',
          type: 'Kontrak',
          period: 'Sep 2024 – Sep 2026',
          description:
            'Membangun layanan backend dari awal menggunakan Go dan Gin untuk mendukung alur kerja utama aplikasi. Merancang RESTful API, menyusun logika bisnis modular dengan Clean Architecture, mengoptimalkan kueri SQL untuk akses data yang andal, serta mengintegrasikan RabbitMQ untuk pemrosesan tugas asinkron.',
        },
        {
          role: 'Backend Java Trainee',
          company: 'SYNRGY Academy & BCA',
          type: 'Bootcamp',
          period: 'Mar 2024 – Agu 2024',
          description:
            'Berkolaborasi pada SATU Banking, proyek tim backend core banking bootcamp menggunakan Java Spring Boot. Mengimplementasikan RESTful API, autentikasi OAuth2 dan JWT, persistensi PostgreSQL, serta pemrosesan event asinkron dengan Apache Kafka.',
        },
      ],
    },
    skills: {
      eyebrow: 'Keahlian',
      title: 'Keahlian Teknis',
      description: 'Bahasa pemrograman, perkakas, dan praktik rekayasa utama yang saya gunakan.',
      categories: [
        {
          id: 'programming-languages',
          title: 'Bahasa Pemrograman',
          items: ['Go', 'Python', 'TypeScript', 'SQL'],
        },
        {
          id: 'software-development',
          title: 'Pengembangan Perangkat Lunak',
          items: ['RESTful APIs', 'Gin', 'React.js', 'Vue.js', 'Astro', 'Tailwind CSS'],
        },
        {
          id: 'database-messaging',
          title: 'Basis Data & Messaging',
          items: ['PostgreSQL', 'MySQL', 'Redis', 'RabbitMQ', 'Apache Kafka'],
        },
        {
          id: 'software-architecture',
          title: 'Arsitektur Perangkat Lunak',
          items: [
            'Clean Architecture',
            'Microservices',
            'API Design',
            'Relational Data Modeling',
            'Asynchronous Processing',
          ],
        },
        {
          id: 'devops-tooling',
          title: 'DevOps & Perkakas',
          items: ['Docker', 'Git', 'GitHub Actions'],
        },
        {
          id: 'ai-assisted-development',
          title: 'Pengembangan Berbantuan AI',
          items: [
            'Prompt Engineering',
            'Context Engineering',
            'Agent Skills',
            'Multi-Agent Orchestration',
            'SDLC Automation',
            'Human-in-the-Loop Governance',
          ],
        },
      ],
    },
    projects: {
      eyebrow: 'Proyek',
      title: 'Proyek Pilihan',
      description:
        'Repositori publik yang menyoroti arsitektur perangkat lunak, sistem backend, dan perkakas alur kerja.',
      viewAllProjects: 'Lihat Semua Proyek',
      readCaseStudy: 'Studi Kasus',
      readCaseStudySr: 'Baca studi kasus:',
      githubButton: 'GitHub',
      githubAriaPrefix: 'Lihat di GitHub:',
      backToProjects: 'Kembali ke Proyek',
      viewOnGithub: 'Lihat di GitHub',
      viewLive: 'Lihat Live',
      engineeringStack: 'Stack Teknologi',
      engineeringHighlights: 'Sorotan Rekayasa',
      implementedHeading: 'Sudah Diimplementasikan',
      plannedHeading: 'Direncanakan',
      architectureHeading: 'Arsitektur',
      diagramHint: 'Pilih komponen atau gunakan tombol panah untuk memeriksa perannya.',
      diagramLegendSummary: 'Referensi Komponen',
      technicalDetailsHeading: 'Detail Teknis',
      englishBodyNotice:
        'Narasi studi kasus mendalam di bawah ini saat ini tersedia dalam Bahasa Inggris.',
      ctaTitle: 'Ingin mendiskusikan tantangan rekayasa?',
      ctaDescription:
        'Saya membangun layanan backend, aplikasi full-stack, dan arsitektur perangkat lunak yang terstruktur. Mari berdiskusi.',
      ctaButton: 'Hubungi Saya',
      showcasePage: {
        title: 'Proyek',
        description:
          'Proyek perangkat lunak publik dengan diagram arsitektur, stack berkategori, dan catatan implementasi faktual.',
        jumpToCaseStudy: 'Baca Studi Kasus Lengkap',
      },
    },
    openSource: {
      eyebrow: 'Open Source',
      title: 'Open Source & GitHub',
      description: 'Kontribusi eksternal terverifikasi berdampingan dengan aktivitas publik GitHub.',
      externalHeading: 'Kontribusi Eksternal',
      viewPrLabel: 'Lihat PR',
      relatedIssuePrefix: 'Issue upstream terkait',
      activityHeading: 'Kontribusi GitHub',
      activityDescription: 'Aktivitas commit dan repositori publik untuk @devhabil.',
      contributionsSuffix: 'kontribusi dalam satu tahun terakhir',
      updatedLabel: 'Data diperbarui',
      checkedLabel: 'Terakhir diperiksa',
      periodLabel: 'Periode',
      lessLabel: 'Rendah',
      moreLabel: 'Tinggi',
      unavailableTitle: 'Grafik kontribusi sedang tidak tersedia',
      unavailableDescription:
        'Data kontribusi terbaru tidak dapat dimuat saat ini. Anda dapat melihat aktivitas langsung di GitHub.',
      viewGithubProfile: 'Lihat Profil di GitHub',
    },
    articles: {
      title: 'Artikel',
      description:
        'Catatan seputar rekayasa perangkat lunak, arsitektur backend, dan pembangunan alur kerja pengembangan berbantuan AI.',
      backToArticles: 'Kembali ke Daftar Artikel',
      readArticle: 'Baca Artikel',
      publishedOn: 'Diterbitkan pada',
      updatedOn: 'Diperbarui pada',
      readingTimeSuffix: 'menit baca',
      translationAvailable: 'Baca dalam Bahasa Inggris',
      emptyState: {
        title: 'Belum ada artikel yang dipublikasikan',
        description:
          'Tulisan sedang disiapkan. Artikel mendatang akan membagikan catatan praktis dari proyek rekayasa nyata dan perjalanan membangun AI development workflow.',
        browseProjectsCta: 'Lihat Proyek',
        backHomeCta: 'Kembali ke Beranda',
      },
    },
    contact: {
      eyebrow: 'Kontak',
      title: 'Hubungi Saya',
      description:
        'Terbuka untuk peran Software Engineer, kolaborasi teknis, dan proyek independen. Email adalah cara tercepat untuk menghubungi saya.',
      channels: [
        {
          id: 'email',
          label: 'Email',
          value: SITE_IDENTITY.email,
          href: `mailto:${SITE_IDENTITY.email}`,
          hint: 'Untuk tawaran kerja & kolaborasi',
          external: false,
        },
        {
          id: 'linkedin',
          label: 'LinkedIn',
          value: SITE_IDENTITY.linkedinHandle,
          href: SITE_IDENTITY.linkedinUrl,
          hint: 'Profil profesional & jaringan',
          external: true,
        },
        {
          id: 'github',
          label: 'GitHub',
          value: SITE_IDENTITY.githubHandle,
          href: SITE_IDENTITY.githubUrl,
          hint: 'Kode, proyek & kontribusi',
          external: true,
        },
      ],
    },
    footer: {
      rightsReserved: 'Hak cipta dilindungi.',
    },
    notFound: {
      code: '404',
      title: 'Halaman tidak ditemukan',
      description: 'Halaman yang Anda buka tidak tersedia atau mungkin telah dipindahkan.',
      backHomeCta: 'Kembali ke Beranda',
    },
  },
};

export function getProfileContent(locale: Locale): LocalizedProfileContent {
  return PROFILE_CONTENT[locale];
}
