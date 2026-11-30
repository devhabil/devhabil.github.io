# Workflow: Security Review

> **Layer:** `Layer 2 — Capability & Domain` | **Paired Template:** [SECURITY_REVIEW.md](../templates/SECURITY_REVIEW.md) | **Invocation Pattern:** [SDLC_WORKFLOW_PROMPTS.md](../prompts/SDLC_WORKFLOW_PROMPTS.md)

---

## 1. Context Load Manifest (Selective Loading)

- **Always Applicable Baseline:** [core/README.md](../core/README.md) (Tier 1–6 precedence & enforcement boundary) and [core/SAFETY_AND_GOVERNANCE.md](../core/SAFETY_AND_GOVERNANCE.md) (primary specification for this workflow).
- **Conditional Core:** [core/ENGINEERING_STANDARDS.md](../core/ENGINEERING_STANDARDS.md) (defensive boundary handling), [core/OPERATING_MODES.md](../core/OPERATING_MODES.md), and [core/PREFERENCES.md](../core/PREFERENCES.md) when mentorship or style applies.
- **Paired Template:** [templates/SECURITY_REVIEW.md](../templates/SECURITY_REVIEW.md).
- **Scoped Task Inputs:** Target diff, untracked new files, relevant security policies, configuration files, and any scanner output.

---

## 2. Purpose & When to Use

Identify security, privacy, prompt-injection, and governance risks before code, configurations, or documentation are committed, merged, or published.

- **Use when:** Handling untrusted inputs, authentication/authorization, external integrations, scripts/commands, configuration templates, or preparing any change for public distribution.

---

## 3. Inputs & Preconditions

- **Required Input:** Exact changed files, direct reads of untracked files, and stated trust/deployment context (private vs. public repository).
- **Precondition:** Read-only inspection. Never print, copy, or echo real secret values if discovered—redact immediately and alert the human.

---

## 4. Step-by-Step Procedure

1. **Map Trust Boundaries & Attack Surface:**
   - Identify all untrusted inputs (user input, tickets, external docs, tool outputs, environment variables, third-party APIs) and sensitive assets (credentials, private paths, user data, host execution).
2. **Audit Secret & Privacy Hygiene:**
   - Inspect both tracked diffs and **untracked files directly** for API keys, tokens, passwords, private keys, emails, personal usernames, personal absolute paths, private configs, or raw chat transcripts.
   - Verify example configurations use obvious non-functional placeholders (e.g., `<YOUR_API_KEY>`, `<workspace-root>`).
   - Check version-control author metadata when preparing public commits.
3. **Audit Prompt-Injection & Untrusted-Input Defenses:**
   - Confirm untrusted content is never granted executable authority or allowed to bypass Tier 1–2 rules.
   - Verify boundary input validation, safe error handling (no sensitive stack/secret leaks), and safe defaults.
4. **Audit Least Privilege & Human Oversight:**
   - Confirm commands, permissions, and file access stay strictly within authorized workspace boundaries and minimal scope.
   - Confirm destructive, state-changing, or unsandboxed operations retain explicit human approval gates—never recommend weakening runtime permissions for convenience.
5. **Verify Dedicated Tooling & Honest Limits:**
   - Distinguish manual inspection from dedicated security tooling (e.g., secret scanners, static analyzers).
   - Explicitly note that Markdown policies and ignore files are **neither** secret scanners **nor** enforceable access-control mechanisms.
   - Never declare an artifact "100% secure"; report exact scope reviewed, findings by severity, and unverified attack surfaces.
6. **Produce Security Report:** Populate [templates/SECURITY_REVIEW.md](../templates/SECURITY_REVIEW.md) with findings, required remediations, scanner evidence (with attribution and exit codes), and residual risks.

---

## 5. Mode Adaptation

- **Development Mode:** Present concise threat findings, severity, exact file/line locations, concrete fixes, and pre-publication blockers.
- **Learning Mode:** Explain *why* each vulnerability class or hygiene boundary matters (e.g., why ignore files fail on tracked history or why Markdown cannot enforce OS access control) without making unauthorized edits ([core/OPERATING_MODES.md](../core/OPERATING_MODES.md)).

---

## 6. Human-in-the-Loop Checkpoints

- **Gate 1 (Exposure Response):** If a real credential or private data leak is spotted, stop immediately and alert the human for redaction/revocation.
- **Gate 2 (Risk Acceptance):** Human must explicitly approve remediation completion or documented risk acceptance before publication.

---

## 7. Exit Criteria

- [ ] Tracked diffs and untracked files were inspected for secrets, private data, injection vectors, and least-privilege violations.
- [ ] Dedicated scanner results (or explicit absence thereof) and honest security limitations are recorded in [SECURITY_REVIEW.md](../templates/SECURITY_REVIEW.md).
- [ ] Zero real credentials or private paths appear in the report.
