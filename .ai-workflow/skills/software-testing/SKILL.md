---
name: software-testing
description: Design and execute risk-based, batch-first static, functional, and behavioral verification with selective session isolation and honest reporting of exit codes and coverage gaps.
---

# Skill: Software Testing & Verification

> **Layer:** `Layer 2 — Portable Skill` | **Catalog:** [skills/README.md](../README.md)

---

## 1. Purpose

Verify code, configuration, documentation, or workflow changes proportionately against acceptance criteria using batch-first execution while disclosing failures, methodology limits, and unverified gaps honestly.

## 2. When to Use / When NOT to Use

- **Use when:** Validating implemented changes, running static/unit/integration/behavioral checks, diagnosing test failures, or verifying targeted regressions.
- **Do NOT use when:** Requirements or plans are not yet defined, or as a substitute for independent security review ([security-review](../security-review/SKILL.md)) or code review ([code-review](../code-review/SKILL.md)).

## 3. Selective Context Loading

- **Mandatory Baseline:** [core/README.md](../../core/README.md) and [core/SAFETY_AND_GOVERNANCE.md](../../core/SAFETY_AND_GOVERNANCE.md) (epistemic honesty, verification attribution, HITL).
- **Required Context:** [core/ENGINEERING_STANDARDS.md](../../core/ENGINEERING_STANDARDS.md) (Section 4: Testing & Objective Verification).
- **Optional Context:** [core/CONTEXT_AND_CONTINUITY.md](../../core/CONTEXT_AND_CONTINUITY.md), [core/OPERATING_MODES.md](../../core/OPERATING_MODES.md), [core/PREFERENCES.md](../../core/PREFERENCES.md), active acceptance criteria, changed files, and relevant test suites.

## 4. Canonical References (No Duplication)

- **Workflow:** [workflows/TESTING.md](../../workflows/TESTING.md).
- **Template:** [templates/TEST_REPORT.md](../../templates/TEST_REPORT.md).
- **Prompts:** [prompts/SDLC_WORKFLOW_PROMPTS.md](../../prompts/SDLC_WORKFLOW_PROMPTS.md) (Sections 4, 8).

## 5. Inputs & Expected Outputs

- **Inputs:** Acceptance criteria, changed/untracked file set, existing test suites or synthetic evaluation inputs (fictional projects only).
- **Outputs:** Completed `TEST_REPORT.md` containing exact checks, commands/methods, executor attribution (*Agent* vs. *Developer* vs. *Not Run*), exit codes, defects found, targeted regressions, and honest coverage gaps.

## 6. Execution Boundaries & Human Approval Gates

- **Posture:** Read-only inspection and authorized test execution only. Do not install test frameworks/dependencies or alter runtime permissions without explicit approval.
- **Batch & Isolation Integrity:** Consolidate compatible checks into batches, but isolate high-risk contamination behavioral tests (prompt injection, mode boundaries). Never expose rubrics/expected answers to evaluated agents when independent evaluation is supported; label same-session checks honestly as *tabletop* or *guided walkthroughs*.
- **Human Approval Gates:** Require explicit human approval for every host test command in restricted/unsandboxed environments and for accepting unverified coverage gaps.

## 7. Completion Criteria

- [ ] Proportionate checks ran with exact exit codes, attribution, and synthetic-only behavioral inputs.
- [ ] Skipped checks, batch/sandbox caveats, and remaining risks are reported transparently in `TEST_REPORT.md`.
- [ ] Zero fabricated PASS claims or unauthorized dependency installations occurred.
