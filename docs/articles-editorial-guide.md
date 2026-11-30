# Bilingual Article Infrastructure & Editorial Guidelines

This document defines the content architecture and editorial standards for publishing articles on Muhammad Habil Arifin's portfolio website.

## 1. Content Collection Architecture

Articles are managed through Astro Content Collections (`src/content.config.ts`) under `src/content/articles/`.

Recommended folder convention for future articles:

```text
src/content/articles/
├── articles.md            # Legacy placeholder (kept as draft: true)
├── en/                    # Approved English articles
│   └── <slug>.md
└── id/                    # Approved Indonesian translations / originals
    └── <slug>.md
```

### Routing Behavior

- English articles (`lang: "en"`, `draft: false`) render at `/articles/<slug>/`.
- Indonesian articles (`lang: "id"`, `draft: false`) render at `/id/articles/<slug>/`.
- Any file with `draft: true` (the schema default) is excluded from article listings, static route generation, and `sitemap.xml`.
- When zero published articles exist for a locale, `/articles/` and `/id/articles/` display a clean empty state.
- Pairing two translations with the same `translationKey` automatically enables cross-language links and bidirectional `hreflang` tags on the article detail page.

## 2. Frontmatter Contract

```md
---
title: "Concise, Specific Engineering Title"
excerpt: "One to two sentences summarizing the concrete problem and engineering takeaway."
pubDate: 2026-12-01
updatedDate: 2026-12-05
lang: "en"                  # "en" | "id"
translationKey: "ai-workflow-part-1"
slug: "why-i-built-an-ai-development-workflow"
draft: true                 # Set to false only after explicit human review and approval
category: "Engineering"
series: "AI Development Workflow"
seriesOrder: 1
tags: ["Workflow", "Architecture", "Governance"]
---
```

## 3. Editorial Standards for the AI Development Workflow Series

Future articles will document the actual journey of designing, building, verifying, and adopting the **AI Development Workflow** in real projects. Every article must adhere to the following standards:

1. **Natural, Professional, Human-Readable Storytelling**
   - Write clearly for practicing engineers. Prefer concrete explanations over abstract slogans.
   - Structure each piece around a real problem encountered, decisions evaluated, what actually worked or failed, and what changed as a result.
2. **First-Person Voice Grounded in Verified Experience**
   - Use first-person perspective (`I` / `Saya`) anchored to real development steps you personally executed and verified.
   - Do not invent hypothetical scenarios, fabricated metrics, or unverified benchmarks.
3. **Technical Accuracy & Genuine Implementation Evidence**
   - Anchor claims to actual repository structures, architecture trade-offs, commands, configuration patterns, or observed runtime behavior.
   - Distinguish clearly between implemented behavior, known limitations, and planned improvements.
4. **What to Avoid**
   - Generic AI-generated phrasing, filler introductions, or overly dramatic conclusions.
   - Exaggerated claims (for example, calling markdown instructions "unbreakable security" instead of explaining defense-in-depth boundaries honestly).
   - Repetitive sentence structures and unnecessary buzzwords or jargon.
5. **Security & Privacy Pre-Publication Check**
   - Never include private local filesystem paths, personal tokens, credentials, private repository URLs, or raw `.env` values in articles or code snippets.
   - Keep every new article as `draft: true` until reviewed and approved for publication.
   - **Public Repository Visibility Boundary:** `draft: true` prevents site publication, route generation, and sitemap indexing only—it does **not** make a committed file private inside a public GitHub repository or Git history. Keep sensitive or unreviewed working drafts local and untracked until cleared for public repository visibility.
