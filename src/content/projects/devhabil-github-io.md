---
title: "Personal Portfolio"
tagline: "Bilingual software engineering portfolio and technical writing platform"
summary: "A static-first English and Indonesian software engineering portfolio (devhabil.github.io) built with Astro 7, Tailwind CSS v4, strict Zod schemas, interactive SVG architecture diagrams, and zero client framework overhead."
tier: "featured"
projectType: "Web Application"
techStack: ["Astro 7", "TypeScript", "Tailwind CSS v4", "Zod", "GitHub Actions"]
keyFeatures:
  - "Static-first bilingual routing (EN at / and ID at /id/) backed by centralized, strictly typed TypeScript profile data"
  - "Hybrid project showcase with keyboard-accessible tabs, responsive SVG architecture diagrams, and no-JS fallbacks"
  - "Fail-closed bilingual article infrastructure with Zod schema validation and strict draft isolation across pages and sitemap.xml"
  - "WCAG AA dark/light theme tokens, XSS-escaped JSON-LD structured data, and automated GitHub Actions Pages deployment"
github_link: "https://github.com/devhabil/devhabil.github.io"
liveUrl: "https://devhabil.github.io"
order: 3
---

## Overview

**Personal Portfolio** (`devhabil.github.io`) is my personal engineering portfolio and technical writing platform built with Astro 7 and Tailwind CSS v4. It generates static HTML and inline SVG at build time while relying only on lightweight native TypeScript for progressive interactions.

## Architecture & Engineering Decisions

- **Centralized Typed Data & Localization:** Profile content, categorized skills, project metadata, diagram definitions, and Open Source records live in typed modules under `src/data/` and `src/i18n/`, feeding shared page components for English (`/`) and Indonesian (`/id/`) routes without duplicating markup.
- **Zero-Framework Progressive Enhancement:** Theme toggling, mobile navigation, hybrid project tabs, and interactive SVG architecture inspectors rely on standard HTML semantics (`<details>`, ARIA `tablist`/`tabpanel`, `aria-live`) and small native scripts—keeping every section readable even when JavaScript is disabled.
- **Content Collections & Draft Isolation:** Astro Content Collections validate project and article frontmatter with strict Zod rules (including HTTP/HTTPS URL checks and single-segment kebab-case slugs). Articles default to `draft: true`, preventing unpublished files from generating routes or entering `sitemap.xml`.
- **Public GitHub Activity Integration:** General GitHub contribution activity is parsed securely without client tokens, falling back cleanly if data is unavailable.

## Delivery & Governance

Automated builds run on Node 22 via GitHub Actions (`.github/workflows/deploy.yml`) and deploy `./dist` directly to GitHub Pages. Development follows the adopted AI Development Workflow with independent read-only code/security reviews and redacted Gitleaks scanning.
