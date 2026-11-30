---
title: "AI Development Workflow"
tagline: "Three-layer framework for structured AI-assisted software engineering"
summary: "A modular, agent-agnostic workflow repository defining governance invariants, progressive context loading, portable skills/roles, and fail-closed security guardrails."
tier: "featured"
projectType: "Engineering Framework"
statusBadge: "Main Branch · No GitHub Release Yet"
techStack: ["PowerShell", "Markdown", "GitHub Actions", "Gitleaks", "JSON Manifests"]
keyFeatures:
  - "Three-layer architecture separating Universal Core (<= 24 KB), portable Layer 2 SDLC capabilities, and thin Layer 3 adapters"
  - "Runtime-verified on Antigravity CLI (v1.5.20, Windows 10) including live PreToolUse secret blocking and --resume drift recovery"
  - "Documentation-verified and statically config-validated adapters for OpenAI Codex CLI and Claude Code (not runtime-tested)"
  - "Dry-run-by-default PowerShell adoption installer with SHA-256 verification and redacted Gitleaks scanning"
github_link: "https://github.com/devhabil/ai-development-workflow"
order: 1
---

## Overview

**AI Development Workflow** is a modular, agent-agnostic, and language-agnostic repository designed to bring repeatable software engineering discipline to AI-assisted development. Rather than scattering ad-hoc prompts across projects, it formalizes security boundaries, engineering standards, context continuity, and human-in-the-loop approval gates as plain-Markdown specifications bound to thin runtime adapters.

## Architecture & Layer Boundaries

The repository enforces a strict three-layer separation so canonical rules never drift across tools:

- **Layer 1 — Universal Core (`core/`):** Six tool-neutral Markdown specifications constrained to a `<= 24 KB` combined budget (`<= 6 KB` per file) covering 6-tier instruction precedence, safety and prompt-injection defense, engineering standards, context continuity, operating modes, and safe preferences.
- **Layer 2 — Portable Capabilities:** Composable SDLC workflows, paired output templates, prompt playbooks, 8 portable `SKILL.md` bundles, 7 agent role blueprints (`orchestrator`, `architect`, `implementer`, `test-engineer`, `code-reviewer`, `security-reviewer`, `mentor`), and language guidance modules.
- **Layer 3 — Thin Runtime Adapters:**
  - **Antigravity CLI (`v1.5.20`, Windows 10) — Runtime Verified:** Zero-copy manifests (`.agents/*.json`), 7 custom agent wrappers, live `PreToolUse` blocking on sensitive reads, adopted-repository discovery, and live `--resume` drift checks.
  - **OpenAI Codex CLI & Claude Code — Documentation & Static Config Validated Only:** Thin adapter manifests and rule structures validated statically against official documentation; live runtime execution has not been tested yet.

## Security & Verification Evidence

- **PreToolUse Secret Guard (`agy-secret-guard.ps1`):** Fail-closed hook intercepting sensitive file paths (`.env*`, private keys, credential stores, global AI/SSH/cloud directories) and indirect environment/token-dumping commands while preserving manual command approval on Windows 10.
- **Redacted Secret Scanning (`scan-secrets.ps1`):** Fail-closed Gitleaks wrapper always passing `--redact` and suppressing raw secret values while returning explicit exit codes (`0` pass, `1` findings, `2` blocked).
- **Explicit Limits:** Documentation clearly states that Markdown specifications, ignore files, and command-pattern filters are defense-in-depth guardrails—never substitutes for OS-level sandboxing or dedicated security scanners.

## Publication Status

Phases 1–8 are committed on `main` (including commit `e55df25` adding cross-agent adapter contracts, a dry-run-by-default PowerShell installer with SHA-256 verification and rollback, and release-readiness docs), with GitHub Actions CI (`Security & Repository Validation`) verified on `main`. No GitHub Release or Git tag has been published yet (`v0.9.0-rc.1` is documented as a recommended pre-release target).
