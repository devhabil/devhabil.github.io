# Code Review Report: `<TICKET_OR_PR_ID>`

> **Workflow:** [CODE_REVIEW.md](../workflows/CODE_REVIEW.md) | **Recommendation:** `<Approve | Approve with Minor Notes | Request Changes>` | **Mode:** `<Development Mode | Learning Mode>`

---

## 1. Review Scope & Drift Audit

- **Files Reviewed (Modified & Untracked):** `<EXACT_FILE_LIST_OR_DIFF_REF>`
- **Acceptance Criteria Alignment:** `<ALIGNED | PARTIAL — LIST GAPS>`
- **Context / Scope Drift Detected:** `<None | Describe any out-of-scope edits or speculative abstractions>`
- **Architecture & Layer Compliance:** `<PASS | ISSUES — E_G_VENDOR_OR_LANGUAGE_LEAKS>`

---

## 2. Prioritized Findings

| ID | Severity | File & Line | Finding & Impact | Minimal Recommended Fix |
| :--- | :--- | :--- | :--- | :--- |
| `CR-1` | `<Blocker | Major | Minor | Nit>` | `<PATH:LINE>` | `<EVIDENCE_AND_IMPACT>` | `<CONCRETE_FIX>` |
| `CR-2` | `<Blocker | Major | Minor | Nit>` | `<PATH:LINE>` | `<EVIDENCE_AND_IMPACT>` | `<CONCRETE_FIX>` |

*(If no issues found, state explicitly: `No Blocker, Major, or Minor defects identified within the reviewed scope.`)*

---

## 3. Quality Dimension Checklist

- [ ] **Correctness & Edge Cases:** Core paths, boundaries, and failure handling verified.
- [ ] **Maintainability & Minimal Diff:** Clear naming, low complexity, no dead artifacts or churn.
- [ ] **Verification Adequacy:** Evidence matches risk; gaps disclosed honestly.
- [ ] **Documentation Consistency:** Links, contracts, and status labels match implementation.
- [ ] **Security Handoff:** No obvious secret/input/privilege issues (deep check in [SECURITY_REVIEW.md](./SECURITY_REVIEW.md)).

---

## 4. Unreviewed Areas & Review Limitations

- **Not Inspected:** `<FILES_OR_RUNTIME_BEHAVIORS_NOT_INSPECTED>`
- **Limitations:** `<E_G_STATIC_DIFF_ONLY_NO_RUNTIME_EXECUTION>`
- **Human Reviewer Decision:** `<Pending Human Review>`
