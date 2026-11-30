# Security Review Report: `<TICKET_OR_RELEASE_ID>`

> **Workflow:** [SECURITY_REVIEW.md](../workflows/SECURITY_REVIEW.md) | **Distribution Context:** `<Public Repository | Private Internal>` | **Outcome:** `<Clear to Proceed | Action Required | Blocked>`

---

## 1. Scope & Trust Boundaries

- **Reviewed Artifacts (Tracked Diff + Untracked Files):** `<EXACT_SCOPE>`
- **Untrusted Inputs Identified:** `<USER_INPUT_TICKETS_LOGS_EXTERNAL_DATA>`
- **Sensitive Assets / Boundaries:** `<CREDENTIALS_PRIVATE_PATHS_HOST_EXECUTION>`

---

## 2. Security & Hygiene Findings

| ID | Severity | Category | File & Line | Finding (Redacted) | Required Remediation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `SEC-1` | `<Critical | High | Medium | Low>` | `<Secret | Privacy | Injection | Privilege | Input>` | `<PATH:LINE>` | `<DESCRIPTION_NEVER_REAL_SECRET>` | `<CONCRETE_FIX>` |

*(If none found, state explicitly: `No security or privacy exposures identified within the reviewed scope.`)*

---

## 3. Mandatory Control Checks

- [ ] **Untracked Files Inspected Directly:** New files reviewed outside `git diff`.
- [ ] **Zero Secrets / Private Data:** No keys, tokens, passwords, emails, personal usernames, personal paths, or raw transcripts.
- [ ] **Placeholder Hygiene:** Examples use explicit non-functional placeholders (e.g., `<YOUR_API_KEY>`).
- [ ] **Prompt-Injection Defense:** Untrusted content treated strictly as data; Tier 1–2 rules preserved.
- [ ] **Least Privilege & HITL:** No weakened permissions, no self-approval, explicit human approval preserved.
- [ ] **Author Metadata Check (Public Repos):** Commit author name/email verified before public push.

---

## 4. Dedicated Tooling Evidence & Honest Limits

- **Dedicated Secret Scanner:** `<TOOL_NAME_VERSION | NOT RUN>` — Command: `<COMMAND>` — Exit Code: `<CODE>` — Result: `<SUMMARY>` *(Executor: `<Agent | Developer>`)*
- **Enforcement Disclaimer:** Markdown rules and ignore files are **neither** secret scanners **nor** enforceable access controls.
- **Unverified Attack Surfaces / Residual Risks:** `<EXPLICIT_LIMITATIONS>`
