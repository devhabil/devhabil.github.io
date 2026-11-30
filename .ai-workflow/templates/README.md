# Artifact Templates (`templates/`)

> **Status:** `Specification Implemented (Phase 3 — Standardized Output Contracts)`
>
> **Usage Notice:** Files in `templates/` are plain-Markdown **output schemas** paired with [workflows/](../workflows/README.md). Copy or fill them for a task—never commit real secrets, credentials, personal paths, or confidential company records into public templates.

---

## 1. Purpose & Architectural Boundary

`templates/` belongs to **Layer 2 (Capability and Domain)**. Each template defines a minimal, consistent structure so outputs from humans or AI agents remain concise, verifiable, and portable across projects and tools.

- **Must contain:** Reusable Markdown structure, explicit `<PLACEHOLDER>` markers, and honest status/evidence fields.
- **Must NOT contain:** Agent-specific syntax, OS/IDE requirements, language-specific boilerplate, real secrets, or filled proprietary tickets.

---

## 2. Template Index

| Template | Paired Workflow | Target Budget Proxy | Purpose |
| :--- | :--- | :--- | :--- |
| [REFINED_PROMPT.md](./REFINED_PROMPT.md) | [PROMPT_REFINEMENT.md](../workflows/PROMPT_REFINEMENT.md) | `<= 2.5 KB` | Clarified goal, scope, constraints, and measurable AC |
| [TICKET_ANALYSIS.md](./TICKET_ANALYSIS.md) | [TICKET_ANALYSIS.md](../workflows/TICKET_ANALYSIS.md) | `<= 3 KB` | Problem breakdown, requirements, edge cases, risks, questions |
| [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md) | [IMPLEMENTATION_PLANNING.md](../workflows/IMPLEMENTATION_PLANNING.md) | `<= 3 KB` | Phased technical plan, exact files, trade-offs, approval gates |
| [TEST_REPORT.md](./TEST_REPORT.md) | [TESTING.md](../workflows/TESTING.md) | `<= 3 KB` | Batch/isolated test matrix, attribution, exit codes, gaps |
| [CODE_REVIEW.md](./CODE_REVIEW.md) | [CODE_REVIEW.md](../workflows/CODE_REVIEW.md) | `<= 3 KB` | Severity-ranked findings, drift audit, merge recommendation |
| [SECURITY_REVIEW.md](./SECURITY_REVIEW.md) | [SECURITY_REVIEW.md](../workflows/SECURITY_REVIEW.md) | `<= 3 KB` | Trust boundaries, injection/hygiene checks, scanner limits |
| [CONTEXT_HANDOFF.md](./CONTEXT_HANDOFF.md) | [CONTEXT_HANDOFF.md](../workflows/CONTEXT_HANDOFF.md) | `<= 3.5 KB` | Compact checkpoint, compaction summary, and full handoff |
| [PULL_REQUEST.md](./PULL_REQUEST.md) | [PULL_REQUEST.md](../workflows/PULL_REQUEST.md) | `<= 3 KB` | Change summary, AC trace, evidence, hygiene, rollback notes |
| [ADR.md](./ADR.md) | [IMPLEMENTATION_PLANNING.md](../workflows/IMPLEMENTATION_PLANNING.md) *(optional)* | `<= 2.5 KB` | Lightweight Architecture Decision Record |

---

## 3. Placeholder & Sanitization Conventions

- Wrap all fillable slots in angle brackets using uppercase snake case (e.g., `<TICKET_ID>`, `<TARGET_FILE>`, `<YOUR_API_KEY>`).
- Use relative repository paths or `<workspace-root>`—never absolute personal filesystem paths.
- Preserve honest evidence labels (`Verified`, `Unverified`, `Skipped`, `Agent-Executed`, `Developer-Executed`).
