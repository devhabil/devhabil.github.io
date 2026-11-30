# Workflow: Pull Request Preparation

> **Layer:** `Layer 2 — Capability & Domain` | **Paired Template:** [PULL_REQUEST.md](../templates/PULL_REQUEST.md) | **Invocation Pattern:** [SDLC_WORKFLOW_PROMPTS.md](../prompts/SDLC_WORKFLOW_PROMPTS.md)

---

## 1. Context Load Manifest (Selective Loading)

- **Always Applicable Baseline:** [core/README.md](../core/README.md) (precedence) and [core/SAFETY_AND_GOVERNANCE.md](../core/SAFETY_AND_GOVERNANCE.md) (pre-publication hygiene, HITL, epistemic honesty).
- **Stage-Specific Core:** [core/ENGINEERING_STANDARDS.md](../core/ENGINEERING_STANDARDS.md) (Section 4.5: Review Before Closure).
- **Conditional Core:** [core/CONTEXT_AND_CONTINUITY.md](../core/CONTEXT_AND_CONTINUITY.md) (concise evidence summary) and [core/OPERATING_MODES.md](../core/OPERATING_MODES.md) when mentorship commentary is requested.
- **Paired Template:** [templates/PULL_REQUEST.md](../templates/PULL_REQUEST.md).
- **Scoped Task Inputs:** Active ticket/plan, actual version-control diff and untracked file list, plus outputs from [TESTING.md](./TESTING.md), [CODE_REVIEW.md](./CODE_REVIEW.md), and [SECURITY_REVIEW.md](./SECURITY_REVIEW.md).

---

## 2. Purpose & When to Use

Assemble a concise, auditable pull/merge request package containing verified change summaries, objective verification evidence, pre-publication security checks, rollback notes, and honest disclosure of remaining risks.

- **Use when:** Implementation and verification are complete and changes are ready for human staging, commit, publication, or peer review.

---

## 3. Inputs & Preconditions

- **Required Input:** Verified repository diff, linked ticket/plan, and actual verification results.
- **Precondition:** Never stage, commit, push, open a remote PR, or merge without explicit human approval.

---

## 4. Step-by-Step Procedure

1. **Audit Actual Change Set:**
   - Inspect tracked diffs and **untracked files directly** to confirm every file belongs to the approved scope (no stray temporary files, private configs, or unintended edits).
   - Verify formatting cleanliness (line endings, trailing whitespace, broken documentation links).
2. **Trace Changes to Acceptance Criteria:**
   - Map each major change concisely to the linked ticket/plan acceptance criteria and note any intentional scope adjustments.
3. **Compile Honest Verification Evidence:**
   - Summarize exact checks executed (static, automated tests, behavioral checks, security scans), observed results, exit codes, and attribution (*Agent-Executed* vs. *Developer-Executed*).
   - Explicitly list skipped checks, environment limits, and unverified areas—never omit or soften failures.
4. **Complete Pre-Publication Security & Hygiene Checklist:**
   - Confirm no secrets, credentials, personal paths, emails, or raw transcripts appear in diffs or untracked files.
   - Confirm placeholder conventions (`<PLACEHOLDER>`) and version-control author metadata review before public distribution.
   - Confirm whether a dedicated secret scan was executed (or explicitly mark it pending human execution).
5. **Document Rollback & Operational Impact:**
   - Describe how to revert safely, any migration or compatibility impacts, and follow-up tasks or technical debt logged.
6. **Generate PR Package:** Populate [templates/PULL_REQUEST.md](../templates/PULL_REQUEST.md) and **stop for human review** before any version-control write operation.

---

## 5. Mode Adaptation

- **Development Mode:** Produce a clean, reviewer-ready PR description optimized for fast, accurate auditing.
- **Learning Mode:** Briefly explain *why* traceability, rollback notes, and pre-publication hygiene protect production teams, while keeping the PR artifact itself concise and professional ([core/OPERATING_MODES.md](../core/OPERATING_MODES.md)).

---

## 6. Human-in-the-Loop Checkpoints

- **Gate 1 (Pre-Stage & Pre-Commit Review):** Human inspects untracked files, staged diffs, and commit metadata before approving staging/committing.
- **Gate 2 (Pre-Push & Publication Approval):** Human confirms dedicated secret scan results and explicitly approves pushing or creating the remote PR.

---

## 7. Exit Criteria

- [ ] Change set matches approved scope with zero unintended or private files.
- [ ] Summary, traceability, verified evidence, gaps, hygiene checks, and rollback notes are documented in [PULL_REQUEST.md](../templates/PULL_REQUEST.md).
- [ ] No version-control write operation occurred without explicit human approval.
