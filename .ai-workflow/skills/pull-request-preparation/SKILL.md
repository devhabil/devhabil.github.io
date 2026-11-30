---
name: pull-request-preparation
description: Assemble an auditable pull or merge request package with change summaries, acceptance-criteria traceability, honest verification evidence, pre-publication security checks, and rollback notes.
---

# Skill: Pull Request Preparation

> **Layer:** `Layer 2 — Portable Skill` | **Catalog:** [skills/README.md](../README.md)

---

## 1. Purpose

Package verified repository changes into a clear, review-ready pull/merge request description backed by objective evidence, pre-publication hygiene checks, and safe rollback guidance.

## 2. When to Use / When NOT to Use

- **Use when:** Implementation and proportionate verification are complete and changes are ready for human staging, commit, publication, or peer review.
- **Do NOT use when:** Blocker defects or unresolved security exposures remain open, or as a substitute for independent [code-review](../code-review/SKILL.md) and [security-review](../security-review/SKILL.md).

## 3. Selective Context Loading

- **Mandatory Baseline:** [core/README.md](../../core/README.md) and [core/SAFETY_AND_GOVERNANCE.md](../../core/SAFETY_AND_GOVERNANCE.md) (pre-publication hygiene, HITL, honesty).
- **Required Context:** [core/ENGINEERING_STANDARDS.md](../../core/ENGINEERING_STANDARDS.md) (Section 4.5: Review Before Closure).
- **Optional Context:** [core/CONTEXT_AND_CONTINUITY.md](../../core/CONTEXT_AND_CONTINUITY.md), [core/OPERATING_MODES.md](../../core/OPERATING_MODES.md), linked ticket/plan, actual tracked diffs and untracked file list, and verification reports.

## 4. Canonical References (No Duplication)

- **Workflow:** [workflows/PULL_REQUEST.md](../../workflows/PULL_REQUEST.md).
- **Template:** [templates/PULL_REQUEST.md](../../templates/PULL_REQUEST.md).
- **Prompts:** [prompts/SDLC_WORKFLOW_PROMPTS.md](../../prompts/SDLC_WORKFLOW_PROMPTS.md) (Section 7).

## 5. Inputs & Expected Outputs

- **Inputs:** Verified change set (tracked diffs + direct inspection of untracked files), linked ticket/plan AC, and actual results from testing, code review, security review, and secret scans.
- **Outputs:** Completed `PULL_REQUEST.md` covering goal, change summary, AC traceability, attributed verification evidence, honest unverified gaps, pre-publication hygiene checklist, and rollback plan.

## 6. Execution Boundaries & Human Approval Gates

- **Posture:** **Read-only** drafting and auditing. Never execute version-control write operations (staging, committing, pushing, opening remote PRs, or merging) without explicit human approval.
- **Honest Status Rule:** Leave unchecked items unchecked when verification or secret scanning has not yet run; keep PR status as `Draft` if blocking verification gaps remain.
- **Human Approval Gates:** Explicit human review of untracked files, staged diffs, author metadata, and dedicated secret scan results before commit/push.

## 7. Completion Criteria

- [ ] Change set matches approved scope with zero unintended or private files.
- [ ] `PULL_REQUEST.md` traces ACs, attributes verification evidence, discloses gaps honestly, and includes rollback notes.
- [ ] Zero unauthorized version-control writes occurred.
