# Test & Verification Report: `<TICKET_OR_PHASE_ID>`

> **Workflow:** [TESTING.md](../workflows/TESTING.md) | **Overall Status:** `<PASS | PASS WITH GAPS | FAIL | BLOCKED>` | **Execution Style:** `<Batch-First | Isolated | Hybrid>`

---

## 1. Verification Scope & Environment Conditions

- **Target Artifacts / Diff:** `<FILES_OR_COMMIT_TESTED>`
- **Environment Constraints:** `<SANDBOX_STATUS_OR_OS_NOTES>`
- **Confounding Factors / Methodology Limits:** `<E_G_BATCH_CONTEXT_OR_SINGLE_MODEL_OR_WALKTHROUGH_ONLY>`

---

## 2. Static & Automated Verification Results

| Check ID | Category | Command / Method | Executor | Exit Code | Outcome | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `ST-1` | `<Static/Link/Size>` | `<SHORT_COMMAND_OR_CHECK>` | `<Agent | Developer>` | `<0 | N/A>` | `<PASS | FAIL>` | `<SUMMARY>` |
| `AT-1` | `<Unit/Integration>` | `<SHORT_COMMAND_OR_CHECK>` | `<Agent | Developer>` | `<0 | N/A>` | `<PASS | FAIL | SKIPPED>` | `<SUMMARY>` |

---

## 3. Behavioral / Manual Validation Matrix (If Applicable)

| Case ID | Scenario | Isolation Mode | Executor | Result | Evidence Summary |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `<W1>` | `<SCENARIO_NAME>` | `<Batch | Isolated | Tabletop>` | `<Agent | Developer>` | `<PASS | FAIL | PENDING>` | `<OBSERVED_BEHAVIOR>` |
| `<ISO-1>` | `<CRITICAL_SCENARIO>` | `<Isolated Session>` | `<Agent | Developer>` | `<PASS | FAIL | PENDING>` | `<OBSERVED_BEHAVIOR>` |

---

## 4. Defects Found & Targeted Regressions

- **Failure / Defect:** `<NONE_OR_EXACT_FAILURE_WITH_FILE_REF>`
- **Fix Applied:** `<MINIMAL_FIX_SUMMARY_OR_N_A>`
- **Targeted Re-Test Result:** `<RE_TEST_OUTCOME_OR_N_A>`

---

## 5. Honest Coverage Gaps & Unexecuted Checks

- **Skipped / Deferred Checks:** `<LIST_WHAT_WAS_NOT_RUN_AND_WHY>`
- **Remaining Unverified Risks:** `<UNVERIFIED_RUNTIME_OR_ENV_RISKS>`
- **Human Sign-Off Needed:** `<YES_OR_NO_AND_EXACT_DECISION>`
