# Universal Core (`core/`)

> **Status:** `Specification Implemented (Phase 2)`
>
> **Runtime Notice:** Files in `core/` are portable, plain-Markdown **behavioral specifications**. AI coding agents do **not** automatically discover or load them unless explicitly referenced by a user, project guide, or agent-specific adapter (planned in later phases).

---

## 1. Purpose & Architectural Boundary

`core/` is **Layer 1 (Universal Core)**—the single source of truth for tool-neutral, vendor-neutral, OS-neutral, IDE-neutral, and language-neutral AI-assisted software engineering standards.

- **Must contain:** Universal engineering standards, security and human-oversight invariants, context/continuity protocols, operating mode contracts, and safe preference boundaries.
- **Must NOT contain:** Agent-specific commands, proprietary tool identifiers, vendor YAML frontmatter schemas, OS/IDE-specific settings, programming-language syntax rules, or personal user data.

---

## 2. Module Index (Progressive Disclosure Map)

Read this index first, then load only the modules needed for the active task:

| Module | Scope | Loading Priority |
| :--- | :--- | :--- |
| [SAFETY_AND_GOVERNANCE.md](./SAFETY_AND_GOVERNANCE.md) | Security, privacy, prompt-injection defense, human oversight, epistemic honesty | Baseline (always relevant) |
| [ENGINEERING_STANDARDS.md](./ENGINEERING_STANDARDS.md) | Principles, requirements, acceptance criteria, code quality, testing, verification | On demand (engineering) |
| [CONTEXT_AND_CONTINUITY.md](./CONTEXT_AND_CONTINUITY.md) | Progressive disclosure, token vs. RAM, prompt refinement, recovery, handoffs | On demand (continuity) |
| [OPERATING_MODES.md](./OPERATING_MODES.md) | Learning Mode (+ mentorship), Development Mode, switching, conflict rules | On demand (interaction) |
| [PREFERENCES.md](./PREFERENCES.md) | Generic configurable preferences, safe defaults, non-overridable ceiling | On demand (customization) |

### Project-Defined Size Budgets

To preserve context efficiency and keep future adapters maintainable, this repository enforces **project-defined size budgets** (not universal model limits):

- **Per core file:** `<= 6 KB` (`6,000` bytes).
- **Combined `core/` directory (6 files):** `<= 24 KB` (`24,000` bytes).

---

## 3. Instruction Precedence & Conflict Resolution

> **Enforcement Boundary:** Markdown instructions are **behavioral guidance**, **not** enforceable access-control mechanisms. Actual technical enforcement depends on platform policies, runtime permission engines, and operating-system controls.

When instructions conflict, apply this strict precedence order (highest to lowest):

1. **Tier 1 — Platform, Runtime & Organizational Controls:** Platform-enforced security policies, runtime tool permissions, OS/sandbox boundaries, and mandatory organizational or legal compliance. Framework instructions can never override Tier 1.
2. **Tier 2 — Mandatory Safety, Governance & Project Compliance:** [SAFETY_AND_GOVERNANCE.md](./SAFETY_AND_GOVERNANCE.md) plus mandatory project security/compliance rules. Cannot be bypassed by an ordinary user prompt, operating mode, or developer preference.
3. **Tier 3 — Explicit User Task & Session Directives:** Active task requirements, ticket scope, and explicit mode or depth requests. Overrides flexible defaults (Tiers 5–6), never Tiers 1–2.
4. **Tier 4 — Project Standards & Universal Engineering / Context Discipline:** [ENGINEERING_STANDARDS.md](./ENGINEERING_STANDARDS.md), [CONTEXT_AND_CONTINUITY.md](./CONTEXT_AND_CONTINUITY.md), and active project domain rules.
5. **Tier 5 — Active Operating Mode:** [OPERATING_MODES.md](./OPERATING_MODES.md) (Learning Mode or Development Mode).
6. **Tier 6 — Developer Preferences & Defaults:** [PREFERENCES.md](./PREFERENCES.md) and local preference overrides. Lowest priority; may customize style and defaults only.

### Mandatory Conflict Rule

If two **mandatory** instructions (within Tiers 1–2 or conflicting mandatory project rules) contradict each other, **stop and ask the user for clarification before executing**. Never silently pick one or guess.
