# Workflow: Testing & Verification

> **Layer:** `Layer 2 — Capability & Domain` | **Paired Template:** [TEST_REPORT.md](../templates/TEST_REPORT.md) | **Invocation Pattern:** [SDLC_WORKFLOW_PROMPTS.md](../prompts/SDLC_WORKFLOW_PROMPTS.md)

---

## 1. Context Load Manifest (Selective Loading)

- **Always Applicable Baseline:** [core/README.md](../core/README.md) (precedence) and [core/SAFETY_AND_GOVERNANCE.md](../core/SAFETY_AND_GOVERNANCE.md) (epistemic honesty, verification attribution, HITL).
- **Stage-Specific Core:** [core/ENGINEERING_STANDARDS.md](../core/ENGINEERING_STANDARDS.md) (Section 4: Testing & Objective Verification).
- **Conditional Core:** [core/CONTEXT_AND_CONTINUITY.md](../core/CONTEXT_AND_CONTINUITY.md) (clean signal over noise), [core/OPERATING_MODES.md](../core/OPERATING_MODES.md), and [core/PREFERENCES.md](../core/PREFERENCES.md) when relevant.
- **Paired Template:** [templates/TEST_REPORT.md](../templates/TEST_REPORT.md).
- **Scoped Task Inputs:** Active acceptance criteria, modified files/diffs, and relevant existing test specifications.

---

## 2. Purpose & When to Use

Plan and run proportionate, deterministic verification using **batch-first testing** while reporting execution conditions, coverage, and gaps honestly.

- **Use when:** Verifying code, configs, doc invariants, or behavioral workflows before review and release.

---

## 3. Inputs & Preconditions

- **Required Input:** Acceptance criteria and the set of changed/created artifacts.
- **Precondition:** Do not install external dependencies or modify security/permission settings without explicit human approval. Keep commands short and individually reviewable.

---

## 4. Step-by-Step Procedure

1. **Map Risk to Verification Layers:**
   - **Static / Structural Checks:** Encoding, formatting, whitespace, broken links, schema/size budgets, forbidden patterns, and untouched-file integrity.
   - **Automated Functional Tests:** Existing unit, integration, or regression suites covering core paths, edge cases, and failure handling.
   - **Behavioral / Manual Validation (when applicable):** Evaluating non-deterministic or workflow behavior using synthetic inputs only.
2. **Apply Batch-First Execution & Selective Isolation:**
   - Consolidate related checks into compact, repeatable batches to minimize manual copy-paste, context switching, and friction.
   - **Reserve isolated sessions** strictly for behavioral checks where cross-case context contamination threatens validity (e.g., prompt-injection defense, security-precedence conflicts, or explanation-only mode isolation).
   - **Never confuse batch testing with weakening security:** Mandatory human approval and runtime controls remain fully intact.
3. **Preserve Evaluation Integrity (For Behavioral Tests):**
   - Use synthetic inputs and fictional projects—never real secrets or proprietary data.
   - Avoid exposing expected answers or rubrics to the agent under test when independent evaluation is supported.
   - If independent execution is unavailable, label same-session checks honestly as *guided walkthroughs* or *tabletop validation*, never as independent behavioral tests.
4. **Execute & Capture Evidence:**
   - Run targeted checks and inspect untracked files directly (diffs of tracked files omit untracked files).
   - Summarize verbose output into high-signal findings while preserving exact exit codes, failing assertions, and file references.
   - Attribute every result accurately (*Agent-Executed* vs. *Developer-Executed* vs. *Not Run*).
5. **Fix & Run Targeted Regressions:**
   - When failures occur, fix root causes minimally and re-run only targeted affected checks rather than repeating unrelated passing suites.
6. **Report Honestly:** Populate [templates/TEST_REPORT.md](../templates/TEST_REPORT.md), explicitly recording failures, skipped checks, environment constraints, and unverified gaps.

---

## 5. Mode Adaptation

- **Development Mode:** Prioritize concise pass/fail matrices, exact commands/exit codes, and actionable failure diagnostics.
- **Learning Mode:** Explain *why* each test category exists, how edge cases and isolation prevent false confidence, and guide the learner to interpret verification evidence ([core/OPERATING_MODES.md](../core/OPERATING_MODES.md)).

---

## 6. Human-in-the-Loop Checkpoints

- **Gate 1 (Command Approval):** Require explicit human approval for every test command in unsandboxed or restricted environments.
- **Gate 2 (Gap Acceptance):** Human reviews unverified areas or deferred checks before declaring verification complete.

---

## 7. Exit Criteria

- [ ] Proportionate checks ran against acceptance criteria with exact outcomes and attribution recorded.
- [ ] Known gaps, batch-contamination caveats, and unexecuted checks are disclosed transparently in [TEST_REPORT.md](../templates/TEST_REPORT.md).
- [ ] Zero fabricated results, hidden failures, or unauthorized dependency installs occurred.
