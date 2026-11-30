---
title: "Building a Structured AI Development Workflow: Architecture and Verification Boundaries"
excerpt: "Why ad-hoc prompting breaks down on real repositories, and how I designed a three-layer, human-in-the-loop workflow framework with honest security and runtime boundaries."
pubDate: 2026-11-30
lang: "en"
translationKey: "ai-development-workflow-architecture"
draft: false
category: "Engineering"
series: "AI Development Workflow"
seriesOrder: 1
tags: ["AI Workflow", "Software Architecture", "Governance", "Developer Tools"]
---

## Why Unstructured "Vibe Coding" Breaks Down on Real Repositories

Using a coding agent on a throwaway prototype feels effortless. You describe a feature in two sentences, accept the generated files, and move on. The moment I tried working that same way on repositories I actually needed to maintain, the failure modes showed up quickly.

Four problems repeated across sessions:

1. **Context drift:** After a long conversation, the agent quietly forgot earlier architectural decisions or started inventing features outside the agreed scope.
2. **Unverified assumptions:** Generated descriptions or refactors occasionally claimed capabilities that did not exist in the codebase—or skipped checking whether a build or test suite still passed.
3. **Accidental secret and privacy exposure:** Without explicit boundaries, an agent troubleshooting a configuration issue will gladly inspect environment files, local credential stores, or dump environment variables into terminal logs.
4. **Unbounded edits without rollback safety:** When an agent edits ten files at once without an approved file inventory or checkpoint, reviewing the diff becomes guesswork and rolling back a bad change takes longer than writing the code by hand.

None of these problems are solved by writing a longer prompt. They are engineering process problems, so I decided to treat them like software architecture. That led me to build [`devhabil/ai-development-workflow`](https://github.com/devhabil/ai-development-workflow)—a modular repository currently spanning Phases 1 through 8 on `main` (with no published GitHub Release or Git tag yet, as `v0.9.0-rc.1` remains a pre-release readiness target).

---

## Three-Layer Architecture Overview

Early on, I noticed a maintenance trap: every AI coding tool expects instructions in its own folder format (`.agents/`, `.claude/`, `AGENTS.md`, `CLAUDE.md`). Copying rules into multiple tool directories guarantees they will diverge within a week.

To keep a single source of truth without relying on elevated Windows symlinks, I organized the framework into three strict layers.

### 1. Governance & Context Layer (`core/`, `AGENTS.md`, and Modular Rules)

Layer 1 (`core/`) contains six plain-Markdown specifications covering safety and prompt-injection defense, engineering standards, context continuity, operating modes, and safe preferences. It contains zero tool-specific syntax.

Two constraints kept this layer practical:

- **Strict size budget:** Each core file stays at or below `6 KB`, and the entire `core/` directory stays under `24 KB`. Keeping the baseline compact prevents permanent context bloat.
- **Explicit 6-tier precedence:** Platform/OS controls sit at Tier 1, mandatory security and human-in-the-loop rules at Tier 2, active task directives at Tier 3, engineering standards at Tier 4, operating modes at Tier 5, and style preferences at Tier 6. An ordinary prompt or preference can never override security boundaries.

In an adopted repository, `AGENTS.md` and thin adapter rules bind the coding tool to this core baseline while keeping task-specific details separate from permanent project invariants. Conditional rules load only when needed instead of flooding every turn.

### 2. Reusable Skills & Bounded Subagent Orchestration

Layer 2 holds portable SDLC workflows, output templates, eight `SKILL.md` bundles, and seven agent role blueprints.

Instead of asking one generalist session to plan, write code, review its own diff, and certify security, I split responsibilities cleanly:

- **Skills loaded on demand:** `requirement-refinement` clarifies scope and verifies repository facts before planning; `implementation-planning` produces an exact file inventory, acceptance criteria, and rollback plan behind a human approval gate; `software-testing`, `code-review`, `security-review`, and `pull-request-preparation` structure verification and release readiness.
- **Read-only independent reviewers:** `code-reviewer` and `security-reviewer` are configured with read-only file inspection tools and zero write or shell execution capabilities. When I used this setup while rebuilding my portfolio, the independent `code-reviewer` caught real SVG connector overlaps, box text overflow, and WCAG light-mode contrast issues that I had missed during implementation, while `security-reviewer` flagged JSON-LD `<script>` escaping, ReDoS bounds in HTML parsing, and over-broad CI permissions in GitHub Actions.
- **Non-recursive delegation ceiling (`depth <= 1`):** The `orchestrator` role is restricted to main-agent use (`subagent: false`) and cannot spawn nested trees of subagents. Simple tasks stay single-agent first; delegation happens only when independent review or separation of duties earns the extra coordination cost.

### 3. Deterministic Guardrails (`PreToolUse` Hooks & Redacted Scanners)

Written rules alone are not technical controls. On Windows 10—my primary development machine—OS-level terminal sandboxing is unavailable in the CLI runtime I use, meaning any approved shell command runs directly against the host.

To add a deterministic layer before execution, Layer 3 pairs thin runtime manifests (`.agents/*.json`) with two PowerShell scripts:

- **Fail-closed `PreToolUse` secret guard (`agy-secret-guard.ps1`):** Intercepts file read/write tools and shell commands before they execute. It denies access to `.env*` files (allowing only explicitly sanitized `.env.example`/`.template`/`.sample` files), private keys, database dumps, global `.ssh`/`.aws`/`.gemini` directories, and commands that dump environment variables or extract CLI tokens. If the hook receives empty or malformed JSON, it fails closed with `deny`, and it never weakens manual approval prompts for permitted commands.
- **Redacted secret scanning wrapper (`scan-secrets.ps1`):** Wraps Gitleaks across directory, path, staged, and Git history modes. It always passes `--redact`, filters out raw matched secret lines from console output, and returns explicit exit codes (`0` pass, `1` findings, `2` blocked if the scanner or config is missing). Running `-Mode staged` before every commit turns secret hygiene into a repeatable gate rather than a memory exercise.

---

## Honest Verification Boundaries

One principle I enforced from the start was separating *runtime-verified behavior* from *static validation* and *planned ideas*. Overstating compatibility is just as damaging as overstating security.

In the repository's compatibility matrix (`docs/COMPATIBILITY.md`), verification status is divided explicitly:

- **Antigravity CLI (`v1.5.20`, Windows 10) — Actual Runtime Verified:** I tested `.agents/*.json` discovery, inline core rule expansion, zero-copy skill loading, all seven agent registrations, live `PreToolUse` blocking on sensitive reads, adopted-repository installation via `install-framework.ps1` (dry-run by default with SHA-256 verification), and live session `--resume` drift checks.
- **OpenAI Codex CLI & Claude Code — Documentation & Static Config Validated Only:** Thin adapter structures were written and validated statically against official documentation, but they have **not** been executed in live runtime tests yet.
- **Security limits stated plainly:** Markdown instructions, `.gitignore` patterns, and regex-based command filters are defense-in-depth behavioral guardrails. They are neither OS-level sandboxes nor replacements for dedicated secret scanners, least-privilege CI permissions, or human diff inspection.

---

## Practical Takeaways

If you want AI coding agents to work reliably on real repositories without turning code review into cleanup work, five habits made the biggest difference for me:

1. **Separate permanent rules from task prompts.** Keep governance small, version-controlled, and independent of whatever feature you are building today.
2. **Require an approved file scope before edits.** Stopping at an implementation plan gate catches misunderstandings before twenty files change.
3. **Never let the author grade its own homework.** Running separate read-only code and security reviews surfaces edge cases—from SVG clipping to CI permission scope—that the implementation pass naturally overlooks.
4. **Fail closed on secrets and keep real credentials out of reach.** Pair pre-tool path/command guards with a redacted scanner (`gitleaks --redact`) on staged diffs before every commit.
5. **Label verification status honestly.** Distinguish what actually ran in a live runtime or browser from what was only inspected statically, and never hide gaps behind generic pass claims.
