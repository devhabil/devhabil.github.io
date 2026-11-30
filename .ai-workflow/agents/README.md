# Abstract Agent Roles (`agents/`)

> **Status:** `Specification Implemented (Phase 4 — Tool-Neutral Role Blueprints)`
>
> **Runtime Notice:** Files in `agents/` are plain-Markdown **behavioral specifications**—not technical runtime enforcement, vendor subagent files, or orchestration code (runtime controls belong to Tier 1 and Phase 5 adapters).

---

## 1. Purpose & Architectural Boundary

`agents/` belongs to **Layer 2 (Capability and Domain)**. Each blueprint defines one non-overlapping role composing [core/](../core/README.md), [skills/](../skills/README.md), [workflows/](../workflows/README.md), and [templates/](../templates/README.md).

- **Must contain:** Responsibilities, modes, skill/workflow mappings, scoped context contracts, permission ceilings, acyclic delegation rules, and escalation gates.
- **Must NOT contain:** Vendor tool IDs, proprietary frontmatter, runtime manifests, stack/language bias, secrets, or personal data.

---

## 2. Consolidated 7-Role Blueprint Catalog

*Consolidation:* Stack-specific roles (*Backend* + *Full-Stack*) merge into [IMPLEMENTER.md](./IMPLEMENTER.md). Each role targets `<= 4,000` bytes (byte proxy, not tokens).

| Role Blueprint | Posture / Permission Ceiling | Primary Skills | Delegation Authority |
| :--- | :--- | :--- | :--- |
| [ORCHESTRATOR.md](./ORCHESTRATOR.md) | Read-only coordination & routing | `context-engineering` (+ triage) | Bounded (`depth <= 1`, acyclic) |
| [ARCHITECT.md](./ARCHITECT.md) | Strictly read-only | `requirement-refinement`, `implementation-planning` | None (leaf specialist) |
| [IMPLEMENTER.md](./IMPLEMENTER.md) | Scoped write **only** after approved plan | `pull-request-preparation`, `context-engineering` | None (leaf specialist) |
| [TEST_ENGINEER.md](./TEST_ENGINEER.md) | Scoped test execution & reporting | `software-testing` | None (leaf specialist) |
| [CODE_REVIEWER.md](./CODE_REVIEWER.md) | Strictly read-only & independent | `code-review` | None (leaf specialist) |
| [SECURITY_REVIEWER.md](./SECURITY_REVIEWER.md) | Strictly read-only & independent | `security-review` | None (leaf specialist) |
| [MENTOR.md](./MENTOR.md) | Read-only by default (Explanation-Only) | `learning-mentorship` | None (leaf specialist) |

---

## 3. Portable Orchestration Strategy & Acyclic Delegation Graph

```text
Human (Final Authority & All Sensitive Approvals)
  └─► ORCHESTRATOR (Default: Single-Agent First; Bounded Delegation Depth <= 1)
        ├──► ARCHITECT         (Discovery, Refinement, Design, Planning, ADR)
        ├──► IMPLEMENTER       (Authorized Scoped Implementation + PR Draft)
        ├──► TEST_ENGINEER     (Risk-Based Batch/Isolated Verification)
        ├──► CODE_REVIEWER     (Independent Technical & Drift Review)
        ├──► SECURITY_REVIEWER (Independent Security, Privacy & Injection Review)
        └──► MENTOR            (Learning Mode Mentorship)
```

### Mandatory Multi-Agent Governance Invariants

1. **Single-Agent First:** Simple, localized, or single-stage tasks MUST run with a single role without multi-agent overhead or unnecessary skill activation.
2. **Bounded Acyclic Delegation (`Depth <= 1`):** Only `ORCHESTRATOR` may delegate, and only to leaf specialists. Leaf specialists **cannot** delegate back to `ORCHESTRATOR`, spawn peer agents, or trigger recursive loops.
3. **Zero Permission Escalation & Non-Inheritable Approvals:** No role may widen its own permissions, override Tier 1–2 rules ([core/README.md](../core/README.md), [core/SAFETY_AND_GOVERNANCE.md](../core/SAFETY_AND_GOVERNANCE.md)), or treat a prior handoff/plan as authorization for a new sensitive or version-control write action.
4. **Independent Review Separation:** `CODE_REVIEWER` and `SECURITY_REVIEWER` findings are strictly independent from `IMPLEMENTER` or `ORCHESTRATOR` delivery goals; no role may self-approve its own edits or suppress Blocker/High findings.
5. **Minimal Agent-to-Agent Context Contract:** Handoffs transfer only verified facts, active constraints, exact target paths, unresolved decisions, and approval status ([templates/CONTEXT_HANDOFF.md](../templates/CONTEXT_HANDOFF.md))—never raw transcripts or redundant full-repo dumps.
6. **Conflict Escalation to Human:** Unresolved disputes (e.g., `IMPLEMENTER` vs. `CODE_REVIEWER`/`SECURITY_REVIEWER`) escalate to the human; formal risk acceptance applies only to discretionary residual risks and never overrides mandatory Tier 1–2 rules.
