# Workflow: Implementation Planning

> **Layer:** `Layer 2 — Capability & Domain` | **Paired Template:** [IMPLEMENTATION_PLAN.md](../templates/IMPLEMENTATION_PLAN.md) (Optional: [ADR.md](../templates/ADR.md)) | **Invocation Pattern:** [SDLC_WORKFLOW_PROMPTS.md](../prompts/SDLC_WORKFLOW_PROMPTS.md)

---

## 1. Context Load Manifest (Selective Loading)

- **Always Applicable Baseline:** [core/README.md](../core/README.md) (precedence) and [core/SAFETY_AND_GOVERNANCE.md](../core/SAFETY_AND_GOVERNANCE.md) (Tier 1–2 oversight & approval gates).
- **Stage-Specific Core:** [core/ENGINEERING_STANDARDS.md](../core/ENGINEERING_STANDARDS.md) (principles, planning, minimal diffs) and [core/CONTEXT_AND_CONTINUITY.md](../core/CONTEXT_AND_CONTINUITY.md) (discovery & recovery).
- **Conditional Core:** [core/OPERATING_MODES.md](../core/OPERATING_MODES.md) and [core/PREFERENCES.md](../core/PREFERENCES.md) when pacing, explanation depth, or mentorship applies.
- **Paired Template:** [templates/IMPLEMENTATION_PLAN.md](../templates/IMPLEMENTATION_PLAN.md) (and [templates/ADR.md](../templates/ADR.md) only when a durable architectural decision is required).
- **Scoped Task Inputs:** Approved ticket analysis plus only the relevant architecture docs, target files, and current repository status.

---

## 2. Purpose & When to Use

Design a minimal, phased, reviewable technical implementation plan before mutating repository files or system state.

- **Use when:** Work spans multiple files, modifies contracts/architecture, introduces security-sensitive logic, or requires coordinated verification.
- **Optional lightweight form:** For single-file, low-risk fixes, a brief inline summary of target file and verification check suffices.

---

## 3. Inputs & Preconditions

- **Required Input:** Confirmed ticket analysis or refined prompt with measurable acceptance criteria.
- **Precondition:** Strict read-only posture. Verify current workspace/version-control state first; never overwrite completed work or begin editing before plan approval.

---

## 4. Step-by-Step Procedure

1. **Verify Current Workspace State:**
   - Inspect branch, recent commits, clean vs. dirty state, and existing target files.
   - Reconcile any drift between documentation and actual repository files before proposing edits.
2. **Establish Scope & Invariant Anchor:**
   - Bind every planned step directly to confirmed acceptance criteria and explicit out-of-scope boundaries to prevent context drift.
   - Note non-overridable Tier 1–2 constraints (security, privacy, approval gates, zero unwanted dependencies).
3. **Evaluate Design & Trade-Offs:**
   - Favor the simplest maintainable design satisfying verified requirements ([core/ENGINEERING_STANDARDS.md](../core/ENGINEERING_STANDARDS.md)).
   - Compare key alternatives concisely when meaningful architectural trade-offs exist; propose recording significant decisions using [templates/ADR.md](../templates/ADR.md).
4. **Map Exact File Changes & Execution Batches:**
   - Enumerate exact files to **create**, **modify**, or **delete** (distinguishing mandatory deliverables from optional enhancements).
   - Group work into logical, reviewable batches that keep diffs small and reversible.
5. **Define Verification, Rollback & Approval Gates:**
   - Map each acceptance criterion to proportionate checks (automated tests, static checks, or manual/behavioral validation) and state any known verification limits honestly.
   - Specify rollback/recovery steps if an execution batch fails or is interrupted.
   - Mark explicit human approval gates before state-changing edits, dependency changes, or version-control write operations.
6. **Produce Reviewable Plan:** Populate [templates/IMPLEMENTATION_PLAN.md](../templates/IMPLEMENTATION_PLAN.md) and **stop for human approval** before executing mutations.

---

## 5. Mode Adaptation

- **Development Mode:** Present a crisp, structured plan focused on affected files, trade-offs, verification steps, and approval gates.
- **Learning Mode:** Explain *what, why, where, how*, alternatives, and common pitfalls of the proposed design; do not implement files until explicitly authorized ([core/OPERATING_MODES.md](../core/OPERATING_MODES.md)).

---

## 6. Human-in-the-Loop Checkpoints

- **Gate 1 (Architecture & Scope Approval):** Human approves the exact file list, design trade-offs, and optional enhancements before implementation begins.
- **Gate 2 (Fresh Approval on Resume):** An approved plan does not bypass per-action safety approvals for sensitive commands or version-control writes.

---

## 7. Exit Criteria

- [ ] Actual repository state was verified before planning.
- [ ] Exact file operations, batch order, trade-offs, verification plan, and rollback strategy are documented in [IMPLEMENTATION_PLAN.md](../templates/IMPLEMENTATION_PLAN.md).
- [ ] Zero files were modified prior to explicit human approval.
