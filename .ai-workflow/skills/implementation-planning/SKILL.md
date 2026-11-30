---
name: implementation-planning
description: Inspect verified workspace state and design a minimal, phased, reviewable technical implementation plan (and optional ADR) with explicit approval gates before modifying code.
---

# Skill: Implementation Planning

> **Layer:** `Layer 2 — Portable Skill` | **Catalog:** [skills/README.md](../README.md)

---

## 1. Purpose

Produce a concrete, reversible, reviewable technical plan mapping confirmed acceptance criteria to exact file operations, trade-offs, verification steps, and approval gates prior to mutating state.

## 2. When to Use / When NOT to Use

- **Use when:** Work spans multiple files, introduces architectural or contract decisions, touches security-sensitive boundaries, or requires phased verification.
- **Do NOT use when:** Requirements are still vague or unconfirmed (use [requirement-refinement](../requirement-refinement/SKILL.md) first), or for a trivial single-line read-only query.

## 3. Selective Context Loading

- **Mandatory Baseline:** [core/README.md](../../core/README.md) and [core/SAFETY_AND_GOVERNANCE.md](../../core/SAFETY_AND_GOVERNANCE.md) (Tier 1–2 invariants & HITL).
- **Required Context:** [core/ENGINEERING_STANDARDS.md](../../core/ENGINEERING_STANDARDS.md) and [core/CONTEXT_AND_CONTINUITY.md](../../core/CONTEXT_AND_CONTINUITY.md).
- **Optional Context:** [core/OPERATING_MODES.md](../../core/OPERATING_MODES.md), [core/PREFERENCES.md](../../core/PREFERENCES.md), approved ticket analysis, and only the architecture docs or files directly affected.

## 4. Canonical References (No Duplication)

- **Workflow:** [workflows/IMPLEMENTATION_PLANNING.md](../../workflows/IMPLEMENTATION_PLANNING.md).
- **Templates:** [templates/IMPLEMENTATION_PLAN.md](../../templates/IMPLEMENTATION_PLAN.md) and optional [templates/ADR.md](../../templates/ADR.md).
- **Prompts:** [prompts/SDLC_WORKFLOW_PROMPTS.md](../../prompts/SDLC_WORKFLOW_PROMPTS.md) (Section 3).

## 5. Inputs & Expected Outputs

- **Inputs:** Approved ticket analysis or refined prompt, plus verified live repository state (branch, commit, clean/dirty status, target files).
- **Outputs:** One consolidated `IMPLEMENTATION_PLAN.md` (exact create/modify/delete inventory, mandatory vs. optional items, design trade-offs, verification map, rollback strategy) plus an optional `ADR.md` draft when a durable architectural choice is needed.

## 6. Execution Boundaries & Human Approval Gates

- **Posture:** Strictly **read-only**. Never mutate files, install dependencies, or write version-control state while planning.
- **Drift & Recovery Discipline:** Reconcile documentation against actual workspace state; preserve completed work rather than overwriting it.
- **Human Approval Gates:** Obtain explicit human approval on the exact file list, scope, and optional enhancements before execution begins. An approved plan never bypasses per-action approvals for sensitive commands or version-control writes.

## 7. Completion Criteria

- [ ] Actual workspace state and doc-vs-repo discrepancies were verified before planning.
- [ ] Every planned step traces to confirmed acceptance criteria and protected invariants.
- [ ] Consolidated plan is delivered via `IMPLEMENTATION_PLAN.md` with zero premature mutations.
