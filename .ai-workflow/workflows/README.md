# SDLC Workflows (`workflows/`)

> **Status:** `Specification Implemented (Phase 3 — Manual Workflow Specifications)`
>
> **Runtime Notice:** Files in `workflows/` are tool-neutral, plain-Markdown procedures. AI agents do **not** auto-load or auto-execute them unless referenced by a human, prompt, or future adapter.

---

## 1. Purpose & Architectural Boundary

`workflows/` belongs to **Layer 2 (Capability and Domain)** and operationalizes [core/](../core/README.md) into repeatable SDLC procedures.

- **`core/`:** Universal principles, safety invariants, precedence, and operating modes.
- **`workflows/`:** *When* and *how* to run each SDLC stage (referencing `core/`, never duplicating it).
- **`templates/`:** Standardized output schemas produced by workflows.
- **`prompts/`:** Concise invocation patterns enforcing selective loading.
- **Must NOT contain:** Agent triggers/tool IDs, OS/IDE requirements, language syntax rules, secrets, or personal data.

---

## 2. SDLC Workflow Map & Index

```text
Request -> [1] PROMPT_REFINEMENT -> [2] TICKET_ANALYSIS -> [3] IMPLEMENTATION_PLANNING
                                                                    | (Human Approval Gate)
                                                                    v
           [8] PULL_REQUEST <- [4] TESTING / [5] CODE_REVIEW / [6] SECURITY_REVIEW <- Build
                                    (Cross-Cutting: [7] CONTEXT_HANDOFF at any milestone)
```

| Workflow | Purpose | Paired Template |
| :--- | :--- | :--- |
| [PROMPT_REFINEMENT.md](./PROMPT_REFINEMENT.md) | Clarify vague requests into verifiable specifications | [REFINED_PROMPT.md](../templates/REFINED_PROMPT.md) |
| [TICKET_ANALYSIS.md](./TICKET_ANALYSIS.md) | Break down scope, AC, edge cases, and open questions | [TICKET_ANALYSIS.md](../templates/TICKET_ANALYSIS.md) |
| [IMPLEMENTATION_PLANNING.md](./IMPLEMENTATION_PLANNING.md) | Produce reviewable phased plans before mutating state | [IMPLEMENTATION_PLAN.md](../templates/IMPLEMENTATION_PLAN.md) |
| [TESTING.md](./TESTING.md) | Execute risk-based, batch-first testing and honest reporting | [TEST_REPORT.md](../templates/TEST_REPORT.md) |
| [CODE_REVIEW.md](./CODE_REVIEW.md) | Audit correctness, architecture, maintainability, and drift | [CODE_REVIEW.md](../templates/CODE_REVIEW.md) |
| [SECURITY_REVIEW.md](./SECURITY_REVIEW.md) | Evaluate trust boundaries, injection defense, and hygiene | [SECURITY_REVIEW.md](../templates/SECURITY_REVIEW.md) |
| [CONTEXT_HANDOFF.md](./CONTEXT_HANDOFF.md) | Manage checkpoints, compaction, drift, recovery, and handoff | [CONTEXT_HANDOFF.md](../templates/CONTEXT_HANDOFF.md) |
| [PULL_REQUEST.md](./PULL_REQUEST.md) | Prepare auditable review packages and pre-publication checks | [PULL_REQUEST.md](../templates/PULL_REQUEST.md) |

---

## 3. Shared Workflow Contract

Every workflow in this directory follows five universal invariants:

1. **Selective Context Loading:** Read this index first, then load only the active workflow, its paired template, and files listed in its **Context Load Manifest**.
2. **Non-Bypassable Safety & Precedence:** Selective loading **never** suspends Tier 1–2 security, privacy, prompt-injection defense, human-in-the-loop approval gates, or the six-tier precedence order in [core/README.md](../core/README.md) and [core/SAFETY_AND_GOVERNANCE.md](../core/SAFETY_AND_GOVERNANCE.md).
3. **Dual-Mode Compatibility:** Load [core/OPERATING_MODES.md](../core/OPERATING_MODES.md) and [core/PREFERENCES.md](../core/PREFERENCES.md) whenever interaction style, explanation depth, or Learning Mode mentorship applies.
4. **Honest Budget & Runtime Framing:** File-size caps (`<= 5 KB` workflow, `<= 5.5 KB` handoff) are project byte proxies, not measured model tokens or automated runtime controls.
5. **Fresh Approval for Sensitive Actions:** Prior plans or handoffs never grant automatic authorization for new state-changing, destructive, or version-control write actions.
