# Structured Prompt Library (`prompts/`)

> **Status:** `Specification Implemented (Phase 3 — Reusable Invocation Patterns)`
>
> **Usage Notice:** Files in `prompts/` are concise, copy-pasteable **invocation wrappers** that direct any AI coding agent to load only the relevant [core/](../core/README.md), [workflows/](../workflows/README.md), and [templates/](../templates/README.md) files. They do **not** trigger automatic runtime loading on their own.

---

## 1. Purpose & Architectural Boundary

`prompts/` belongs to **Layer 2 (Capability and Domain)**. It bridges human intent and structured workflows without repeating procedural rules or safety specifications.

- **Must contain:** Concise, parameterized prompt patterns (`<PLACEHOLDER>`) that enforce selective context loading, operating mode selection, and human approval boundaries.
- **Must NOT contain:** Duplicated `core/` rules, duplicated `workflows/` steps, vendor-specific slash commands or tool IDs, raw chat transcripts, or real secrets.

---

## 2. Prompt Library Index

| Library | Target Budget Proxy | Scope |
| :--- | :--- | :--- |
| [SDLC_WORKFLOW_PROMPTS.md](./SDLC_WORKFLOW_PROMPTS.md) | `<= 6 KB` | Single-stage prompts for all 8 SDLC workflows + consolidated multi-stage batch pattern |
| [CONTEXT_ENGINEERING_PROMPTS.md](./CONTEXT_ENGINEERING_PROMPTS.md) | `<= 5 KB` | Discovery, compact checkpoint/compaction, drift audit, interruption recovery, cross-agent handoff |
| [LEARNING_MENTORSHIP_PROMPTS.md](./LEARNING_MENTORSHIP_PROMPTS.md) | `<= 5 KB` | Explanation-only deep dive, guided walkthrough, trade-off analysis, verification coaching |

---

## 3. How to Use Prompt Patterns Safely

1. Pick the matching pattern and replace every `<PLACEHOLDER>` with task-specific values.
2. Keep referenced file lists minimal (**selective context loading**); never paste unrelated logs or dump the full repository.
3. Keep the explicit safety/posture line intact (`Read-only` or `Stop for human approval before modifying files or version control`).
4. Never paste real credentials, private tokens, or confidential external tickets into prompts stored in public repositories.
