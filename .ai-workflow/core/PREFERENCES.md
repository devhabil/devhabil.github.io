# Developer Preferences Contract

> **Precedence Tier:** `Tier 6 — Safe Overridable Defaults (Lowest Priority)`
>
> This file defines the **generic, public preference schema** for customizing interaction style and defaults. **Never store actual personal preferences, account details, machine paths, or credentials in `core/` or any public framework file.**

---

## 1. Supported Configurable Preferences

Projects or individual developers (via private local configuration outside this public core) may configure the following six safe dimensions:

| Preference Key | Purpose | Generic Default | Example Values |
| :--- | :--- | :--- | :--- |
| `conversation_language` | Language used for interactive chat, reviews, and mentorship | `english` | `english`, `indonesian`, `japanese` |
| `artifact_language` | Language used for repository files, code, docs, and commit messages | `english` | `english` (recommended for public repos) |
| `default_mode` | Operating mode used when a session does not specify one | `development` | `development`, `learning` |
| `explanation_depth` | Default level of detail in explanations | `balanced` | `concise`, `balanced`, `detailed` |
| `mentorship_style` | Teaching emphasis when Learning Mode is active | `guided` | `guided`, `socratic`, `example-driven` |
| `communication_style` | Tone and formatting structure of responses | `structured` | `direct`, `structured`, `checklist-first` |

---

## 2. Hard Ceiling (Non-Overridable Boundaries)

Developer preferences apply **only** to style, language, and flexible defaults. Preferences **cannot** override, disable, or weaken:

- **Tier 1:** Platform security policies, runtime tool permissions, OS/sandbox restrictions, or organizational compliance.
- **Tier 2:** [SAFETY_AND_GOVERNANCE.md](./SAFETY_AND_GOVERNANCE.md) — credential protection, public/private separation, workspace containment, prompt-injection defense, human-in-the-loop approval gates, or epistemic honesty.
- **Tier 3:** Explicit directives given by the user in the active session (e.g., explicitly requesting Learning Mode overrides `default_mode: development` for that session).
- **Tier 4 Core Quality Invariants:** Preferences may adjust summary length, but may never instruct an agent to fabricate test results or claim unverified work is complete.

If a local preference attempts to weaken any Tier 1–2 rule, ignore that part of the preference and inform the user transparently.

---

## 3. Sanitized Local Override Example (Template Only)

Keep actual personal overrides in an **untracked local file** or private user configuration outside public version control. Example structure:

```yaml
# Example only — store personal overrides in private local config, never in public core/
preferences:
  conversation_language: "<PREFERRED_CHAT_LANGUAGE>"
  artifact_language: "english"
  default_mode: "learning"
  explanation_depth: "balanced"
  mentorship_style: "guided"
  communication_style: "structured"
```

---

## 4. Separation of Public Defaults vs. Personal Overrides

- **Public Framework (`core/`):** Declares allowed keys, safe neutral defaults, and hard security ceilings.
- **Project-Level Overrides:** May set team-wide conventions (e.g., `artifact_language: english`, `communication_style: structured`) in project documentation.
- **Personal Local Overrides:** Remain strictly on the developer's workstation (excluded from public Git history) and never contain secrets or personal identifiers if shared as examples.
