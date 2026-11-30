# Portable Agent Skills (`skills/`)

> **Status:** `Specification Implemented (Phase 4 — Manual Skill Specifications)`
>
> **Runtime Notice:** Files in `skills/` are plain-Markdown **reusable capability packages** following the `SKILL.md` convention. AI agents do **not** auto-discover or auto-activate them until a Phase 5 adapter or manual prompt references them.

---

## 1. Purpose & Packaging Assumptions

`skills/` belongs to **Layer 2 (Capability and Domain)**. Each skill packages an SDLC capability as a lightweight entry point referencing [core/](../core/README.md), [workflows/](../workflows/README.md), [templates/](../templates/README.md), and [prompts/](../prompts/README.md) without duplicating them.

- **Layout (`agentskills.io` convention):** `skills/<skill-name>/SKILL.md` with lowercase kebab-case `name` and `description` YAML frontmatter only (no vendor keys, tool IDs, OS/IDE/language rules, secrets, or personal paths).
- **No Premature Subfolders:** Optional `scripts/`, `references/`, `examples/`, and `resources/` folders are omitted in Phase 4 because canonical references live in `core/`, `workflows/`, `templates/`, and `prompts/`.
- **Budget Proxy:** Each `SKILL.md` targets `<= 3,500` bytes (project proxy, not measured model tokens).

---

## 2. Skill Catalog (8 Consolidated Capabilities)

| Skill Name | Purpose | Primary References |
| :--- | :--- | :--- |
| [requirement-refinement](./requirement-refinement/SKILL.md) | Clarify ambiguous prompts & break down tickets *(consolidates Prompt Engineering + Ticket Analysis)* | [PROMPT_REFINEMENT](../workflows/PROMPT_REFINEMENT.md), [TICKET_ANALYSIS](../workflows/TICKET_ANALYSIS.md) |
| [implementation-planning](./implementation-planning/SKILL.md) | Design phased, reviewable technical plans & ADRs before mutation | [IMPLEMENTATION_PLANNING](../workflows/IMPLEMENTATION_PLANNING.md), [ADR](../templates/ADR.md) |
| [software-testing](./software-testing/SKILL.md) | Execute risk-based, batch-first testing & honest gap reporting | [TESTING](../workflows/TESTING.md), [TEST_REPORT](../templates/TEST_REPORT.md) |
| [code-review](./code-review/SKILL.md) | Conduct independent technical, architecture & drift reviews | [CODE_REVIEW](../workflows/CODE_REVIEW.md), [CODE_REVIEW tpl](../templates/CODE_REVIEW.md) |
| [security-review](./security-review/SKILL.md) | Audit trust boundaries, injection defense, privacy & secret hygiene | [SECURITY_REVIEW](../workflows/SECURITY_REVIEW.md), [SECURITY_REVIEW tpl](../templates/SECURITY_REVIEW.md) |
| [context-engineering](./context-engineering/SKILL.md) | Operationalize selective loading, checkpoints, compaction, drift & handoffs | [CONTEXT_HANDOFF](../workflows/CONTEXT_HANDOFF.md), [CONTEXT_PROMPTS](../prompts/CONTEXT_ENGINEERING_PROMPTS.md) |
| [pull-request-preparation](./pull-request-preparation/SKILL.md) | Assemble auditable PR packages, AC traces & hygiene checklists | [PULL_REQUEST](../workflows/PULL_REQUEST.md), [PULL_REQUEST tpl](../templates/PULL_REQUEST.md) |
| [learning-mentorship](./learning-mentorship/SKILL.md) | Deliver Learning Mode mentorship under strict Explanation-Only rules | [OPERATING_MODES](../core/OPERATING_MODES.md), [MENTOR_PROMPTS](../prompts/LEARNING_MENTORSHIP_PROMPTS.md) |

---

## 3. Selective Activation & Non-Bypassable Governance

1. **Read Index First:** Load only the single skill matching the active task; skip unrelated skills for simple localized tasks.
2. **Tier 1–2 Always Apply:** Selective loading never suspends [core/README.md](../core/README.md) or [core/SAFETY_AND_GOVERNANCE.md](../core/SAFETY_AND_GOVERNANCE.md).
3. **No Stale Approvals:** Activating a skill never authorizes file mutations, commands, or VCS writes without fresh human approval.
