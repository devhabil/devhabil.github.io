# Implementation Plan: `<TICKET_OR_PHASE_ID>` — `<SHORT_TITLE>`

> **Workflow:** [IMPLEMENTATION_PLANNING.md](../workflows/IMPLEMENTATION_PLANNING.md) | **Status:** `<Proposed — Awaiting Human Approval | Approved>` | **Mode:** `<Development Mode | Learning Mode>`

---

## 1. Verified Workspace Baseline

- **Branch & Latest Commit:** `<BRANCH_NAME>` at `<COMMIT_HASH>`
- **Working Tree State:** `<Clean | Dirty — list exact files>`
- **Doc-vs-Repo Discrepancies:** `<NONE_OR_LIST>`

---

## 2. Scope & Invariant Anchor

- **Linked Ticket / Goal:** `<TICKET_ID_OR_GOAL_SUMMARY>`
- **Protected Invariants (Do Not Break):**
  - `<INVARIANT_1_E_G_CORE_FILES_UNCHANGED>`
  - `<INVARIANT_2_E_G_NO_NEW_DEPENDENCIES>`
- **Explicit Out-of-Scope:** `<EXCLUDED_PHASES_OR_FILES>`

---

## 3. Design Summary & Key Trade-Offs

- **Selected Approach:** `<CONCISE_ARCHITECTURAL_APPROACH>`
- **Alternatives Considered:** `<ALTERNATIVE_AND_WHY_REJECTED>`
- **ADR Required?** `<No | Yes — propose ADR-XXX using templates/ADR.md>`

---

## 4. Exact File Operations

### Mandatory Deliverables
| Action | File Path | Responsibility / Summary of Change |
| :--- | :--- | :--- |
| Create | `<PATH_1>` | `<CONCISE_PURPOSE>` |
| Modify | `<PATH_2>` | `<CONCISE_CHANGE>` |

### Optional Enhancements (Require Explicit Decision)
- `<OPTIONAL_ITEM_OR_NONE>`

---

## 5. Phased Execution Batches & Approval Gates

1. **Batch 1 — `<BATCH_NAME>`:** `<SCOPE_OF_BATCH_1>`
2. **Batch 2 — `<BATCH_NAME>`:** `<SCOPE_OF_BATCH_2>`
3. **Human Approval Gates:**
   - Gate A: Explicit approval of this plan before mutating any file.
   - Gate B: Explicit approval before any sensitive command or version-control write operation.

---

## 6. Verification Plan & Rollback Strategy

- **Planned Checks:**
  - `<STATIC_OR_UNIT_CHECK_1>` → maps to `<AC_ID>`
  - `<INTEGRATION_OR_BEHAVIORAL_CHECK_2>` → maps to `<AC_ID>`
- **Known Verification Limits:** `<ENVIRONMENT_OR_SCOPE_LIMITS>`
- **Rollback / Recovery Strategy:** `<HOW_TO_REVERT_OR_RESUME_SAFELY_IF_INTERRUPTED>`
