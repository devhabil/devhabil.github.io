---
name: context-engineering
description: Operationalize selective context discovery, compact checkpoints, signal-over-noise compaction, drift audits, verify-first interruption recovery, and cross-agent portable handoffs.
---

# Skill: Operational Context Engineering

> **Layer:** `Layer 2 — Portable Skill` | **Catalog:** [skills/README.md](../README.md)

---

## 1. Purpose

Maintain high-signal, minimal-noise context across long tasks, interruptions, multi-agent handoffs, and session transitions using portable Markdown artifacts without relying on raw chat transcripts.

## 2. When to Use / When NOT to Use

- **Use when:** Starting discovery on a resumed task, completing a milestone, compacting long session context, auditing scope drift, recovering from an interruption, or handing work to another session/agent.
- **Do NOT use when:** Performing a brief single-turn lookup that needs no continuity artifact.

## 3. Selective Context Loading

- **Mandatory Baseline:** [core/README.md](../../core/README.md) and [core/SAFETY_AND_GOVERNANCE.md](../../core/SAFETY_AND_GOVERNANCE.md) (privacy, HITL, epistemic honesty).
- **Required Context:** [core/CONTEXT_AND_CONTINUITY.md](../../core/CONTEXT_AND_CONTINUITY.md).
- **Optional Context:** [core/OPERATING_MODES.md](../../core/OPERATING_MODES.md) and [core/PREFERENCES.md](../../core/PREFERENCES.md) (to preserve active mode/style across sessions), live repository/VCS state, and active status/plan docs.

## 4. Canonical References (No Duplication)

- **Workflow:** [workflows/CONTEXT_HANDOFF.md](../../workflows/CONTEXT_HANDOFF.md).
- **Template:** [templates/CONTEXT_HANDOFF.md](../../templates/CONTEXT_HANDOFF.md) (unified `PART A` Compact Checkpoint + `PART B` Full Handoff).
- **Prompts:** [prompts/CONTEXT_ENGINEERING_PROMPTS.md](../../prompts/CONTEXT_ENGINEERING_PROMPTS.md) (Sections 1–5).

## 5. Inputs & Expected Outputs

- **Inputs:** Verified live repository state (branch, commits, clean/dirty/untracked files), active ticket/plan, verification evidence, and prior checkpoint (if recovering).
- **Outputs:** Compact Checkpoint (`PART A`) or Full Portable Handoff (`PART A + B`) preserving verified facts, active constraints, drift audit, unresolved decisions, approval status, evidence, selective load list, and next safe action.

## 6. Execution Boundaries & Human Approval Gates

- **Posture:** Strictly **read-only** state verification and synthesis. Never overwrite completed work during recovery.
- **Non-Inheritable Approvals:** **Never treat a prior handoff, old plan, or stale approval as automatic authorization for any new sensitive, destructive, or version-control write action.**
- **Budget & Portability Honesty:** Use byte-size proxies only; never fabricate token counts without host telemetry, never conflate context tokens with local RAM, and note that cross-agent runtime compatibility is unverified unless tested.
- **Human Approval Gates:** Confirm sanitization before sharing handoffs and re-confirm fresh approval before resuming mutations.

## 7. Completion Criteria

- [ ] State reflects live verified repository reality with any doc-vs-repo drift reported.
- [ ] Output conforms to `CONTEXT_HANDOFF.md` (`PART A` or `PART A + B`) with zero secrets, raw transcripts, or stale-approval carry-over.
- [ ] Minimal next-session selective load list and exact next safe action are explicit.
