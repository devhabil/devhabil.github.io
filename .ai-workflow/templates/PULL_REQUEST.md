# Pull Request: `<SHORT_DESCRIPTIVE_TITLE>`

> **Workflow:** [PULL_REQUEST.md](../workflows/PULL_REQUEST.md) | **Linked Ticket / Phase:** `<TICKET_OR_PHASE_ID>` | **Status:** `<Draft — Pending Human Review | Ready for Approval>`

---

## 1. Summary of Changes

- **Goal:** `<ONE_SENTENCE_PROBLEM_AND_OUTCOME>`
- **Key Changes:**
  - `<CHANGE_GROUP_1>`
  - `<CHANGE_GROUP_2>`
- **Out-of-Scope Preserved:** `<EXPLICITLY_UNTOUCHED_AREAS>`

---

## 2. Acceptance Criteria Traceability

| AC ID | Requirement Summary | Implemented In | Verification Reference |
| :--- | :--- | :--- | :--- |
| `AC-1` | `<SUMMARY>` | `<FILE_PATHS>` | `<CHECK_ID_OR_TEST>` |
| `AC-2` | `<SUMMARY>` | `<FILE_PATHS>` | `<CHECK_ID_OR_TEST>` |

---

## 3. Verification Evidence & Honest Gaps

- **Static / Structural Checks:** `<RESULTS_AND_EXIT_CODES>` *(Executor: `<Agent | Developer>`)*
- **Automated / Behavioral Tests:** `<RESULTS_AND_CONDITIONS>` *(Executor: `<Agent | Developer>`)*
- **Dedicated Secret Scan:** `<TOOL_RESULT_EXIT_CODE | Pending Human Execution>`
- **Known Limitations & Unverified Gaps:** `<EXPLICIT_GAPS_OR_NONE>`

---

## 4. Pre-Publication Security & Hygiene Checklist

- [ ] Tracked diffs and untracked files inspected directly.
- [ ] Zero secrets, API keys, tokens, personal paths, emails, or raw transcripts present.
- [ ] All examples/templates use explicit `<PLACEHOLDER>` markers.
- [ ] Formatting verified (UTF-8 without BOM, consistent line endings, zero trailing whitespace, valid links).
- [ ] Documentation, roadmap, and ADR updates synchronized honestly.
- [ ] Version-control author metadata verified prior to public push.

---

## 5. Rollback & Follow-Up Notes

- **Rollback Plan:** `<SAFE_REVERT_PROCEDURE>`
- **Compatibility / Breaking Impact:** `<None | Describe impact>`
- **Deferred Work / Technical Debt Logged:** `<FOLLOW_UP_ITEMS_OR_ADR_REF>`
- **Human Approval Gate:** Explicit human approval required before staging, committing, pushing, or merging.
