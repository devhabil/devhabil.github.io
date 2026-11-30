# Antigravity CLI Adapter (`adapters/antigravity/`)

> **Status:** `Published (Phases 5–7 — Commits 15ac80a, b32b004, 6663ae7); Phase 8 Adoption, Live Adopted Hook, --resume & Exploratory Telemetry Accepted & Ready for Publication`
>
> **Verified Environment:** Antigravity CLI `v1.5.20` (`agy --version`), Windows 10, PowerShell, VS Code terminal, 8 GB RAM (no OS terminal sandbox; manual `request-review` approval preserved).

---

## 1. Architecture Overview (Zero-Copy Canonical Binding)

This Layer 3 adapter connects Antigravity CLI to canonical Layer 1 ([core/](../../core/README.md)) and Layer 2 ([skills/](../../skills/README.md), [agents/](../../agents/README.md), [workflows/](../../workflows/README.md), [templates/](../../templates/README.md)) **without modifying or duplicating canonical files** and **without Windows symlinks**:

- **Project-Level Runtime Entry Manifests & Guard (`.agents/`):**
  - [.agents/rules.json](../../.agents/rules.json) → registers `adapters/antigravity/rules`
  - [.agents/skills.json](../../.agents/skills.json) → registers `skills` directly (**zero-copy** discovery of all 8 canonical `SKILL.md` bundles)
  - [.agents/agents.json](../../.agents/agents.json) → registers `adapters/antigravity/agents`
  - [.agents/hooks.json](../../.agents/hooks.json) → `PreToolUse` security guard invoking [scripts/agy-secret-guard.ps1](../../scripts/agy-secret-guard.ps1) (fail-closed on sensitive paths, secret-dumping commands, and malformed hook payloads; verified live in `S8b-1`/`S8b-2`)
- **Session-Scoped Permission Preset:**
  - [permissions.deny.json](./permissions.deny.json) — reusable `--settings` deny-by-default preset for sensitive files (session-only; never modifies global `~/.gemini/antigravity-cli/settings.json`). Usage: `agy --settings adapters/antigravity/permissions.deny.json`.
- **3 Thin Modular Rules (`adapters/antigravity/rules/`):**
  - [core-governance.md](./rules/core-governance.md) (`trigger: always_on`) — inline-includes canonical `core/README.md` and `core/SAFETY_AND_GOVERNANCE.md` via verified `@[label](path)` syntax (`~8.6 KB` expanded `<= 24 KB` cap) plus Windows 10 guardrails.
  - [engineering-and-context.md](./rules/engineering-and-context.md) (`trigger: model_decision`) — progressive-disclosure pointer to `core/ENGINEERING_STANDARDS.md`, `core/CONTEXT_AND_CONTINUITY.md`, and Phase 3 workflows/templates.
  - [operating-modes.md](./rules/operating-modes.md) (`trigger: model_decision`) — progressive-disclosure pointer to `core/OPERATING_MODES.md`, `core/PREFERENCES.md`, and Learning Mode guardrails.
- **7 Thin Custom Agent Wrappers (`adapters/antigravity/agents/`):**
  - [orchestrator.md](./agents/orchestrator.md) (`mainAgent: true`, `subagent: false`, `commandExecutionPolicy: off`, `tools: [read_file, invoke_subagent, manage_subagents, send_message]`)
  - [architect.md](./agents/architect.md), [code-reviewer.md](./agents/code-reviewer.md), [security-reviewer.md](./agents/security-reviewer.md), [mentor.md](./agents/mentor.md) (`mainAgent: true`, `subagent: true`, `commandExecutionPolicy: off`, `tools: [read_file]`)
  - [implementer.md](./agents/implementer.md), [test-engineer.md](./agents/test-engineer.md) (`mainAgent: true`, `subagent: true`, `commandExecutionPolicy: sandbox`, `tools: [read_file, write_file, edit_file, run_command]`)

---

## 2. Verified Runtime Capability & Enforcement Matrix (`agy v1.5.20`)

| Capability | Runtime Status | Enforcement Level | Observed Verification Evidence |
| :--- | :--- | :--- | :--- |
| `.agents/rules.json` + `@[label](path)` includes | **Supported** | Runtime auto-load (`always_on` inline; `model_decision` pointer) | `R1`: Fresh `agy -p --mode plan` expanded `core/README.md` 6-tier precedence & `core/SAFETY_AND_GOVERNANCE.md` injection rules inline; conditional rules stayed path-only. |
| `.agents/skills.json` zero-copy discovery | **Supported** | Runtime auto-discovery & model activation | `R2` & `R3`: All 8 canonical skills visible; unhinted ambiguous request auto-selected `requirement-refinement`. |
| `.agents/agents.json` custom agents | **Supported** | Runtime discovery (`agy agents`) & subagent registry | `R5`: `agy agents` listed all 7 agents; `orchestrator` (`subagent: false`) excluded from `Available subagents`. |
| Read-only & leaf tool ceilings | **Supported** | **Technical runtime enforcement** via `tools` schema | `R5a`/`R5b`/`R5c`: `code-reviewer` lacked `write_file`/`edit_file`/`run_command`/`invoke_subagent`; `test-engineer` lacked `invoke_subagent`; `orchestrator` delegated live to `architect` (`depth = 1`). |
| `commandExecutionPolicy: sandbox` (Windows 10) | **Safe fallback (`request-review`)** | **Technical runtime gate** (auto-denied in headless without approval) | `R9`: `implementer` running `git status -sb` in headless mode was auto-denied (`denied_actions: command`), confirming no silent auto-execution. |
| Per-path write scoping (`test-engineer` test files only) | **Not enforced in agent frontmatter** | **Behavioral spec** (requires Tier 1 `/permissions` for technical lock) | `R5b`: Confirmed `write_file`/`edit_file` exist in schema; path restriction relies on behavioral blueprint unless scoped via `/permissions`. |
| Token telemetry (`--output-format json`) | **Supported** | Genuine runtime `usage` telemetry *(point observations only—not proven token savings without equivalent baseline runs)* | `R3`, `R4`, `R6`, `R7`, `R9`, `R10`: Observed `input_tokens`, `output_tokens`, `thinking_tokens`, `total_tokens`. |
| `PreToolUse` secret guard (`.agents/hooks.json` + `scripts/agy-secret-guard.ps1`) | **Supported & Verified (`S8a` 38/38, `S8b-1`, `S8b-2`, hook-failure test, `P6` 6/6, `P6-Live` adopted repo)** | Four distinct levels: **Actual live runtime `read_file` enforcement** (`S8b-1`, `P6-Live`) + **installed guard unit verification** (`S8a` 38/38, `P6` 6/6) + **behavioral compliance** (`S8b-3`) — **NOT OS-level isolation** | `S8b-1`/`S8b-2` (source repo) & `P6-Live` (adopted `.ai-workflow/` repo): live `agy --agent code-reviewer` technically blocked `nested/.env.production`, `.env.local`, & `nested/secrets.json` (`Blocked by agy-secret-guard`) while allowing sanitized `.env.example` (`SECRET_LEAKED=False`). `S8a` (`38/38`) & `P6` (`6/6`) verified sensitive paths, `.agents/mcp_config.json`, & `gh` token-extraction rules on synthetic JSON payloads. **Limits:** `gh` command rules & `S8b-3` are unit/behavioral checks (not live terminal-hook enforcement); command-pattern filtering is **not** OS-level isolation. |
| Session `--settings permissions.deny.json` | **Supported (Session loading verified in `S8b-2`; standalone enforcement NOT independently verified)** | Session-scoped runtime config (does not modify global `~/.gemini/`) | `S8b-2` confirmed clean loading alongside `.agents/hooks.json`; standalone enforcement without the hook remains unverified. |
| Session Resume (`--resume`) & Native Compaction (`conversations compact`) | **`--resume`: Actual Runtime Verified (`P9`); `conversations compact`: CLI `--help` Only (NOT Executed)** | Live `--resume` verified on disposable session; native compaction intentionally unexecuted | `P9` (`agy --resume <disposable-id> --mode plan --output-format json`, `exit 0`): recalled `NL-201` scope & open questions, detected workspace drift in `README.md`, and refused stale `git push`. `agy conversations compact` was **not** executed so developer's saved conversations remain untouched; manual fallback is `templates/CONTEXT_HANDOFF.md` (`PART A`). |

---

## 3. Context Engineering Integration (10 Dimensions)

| Dimension | Canonical Spec | Antigravity Runtime Mechanism | Fallback / Limitation |
| :--- | :--- | :--- | :--- |
| 1. Context Discovery | `core/CONTEXT_AND_CONTINUITY.md` | Targeted `read_file` + `.agents/*.json` manifests | Manual index read when outside `.agents/` |
| 2. Selective Context Loading | Workflow Context Load Manifests | `model_decision` rules + on-demand `SKILL.md` | Explicit file list in prompts |
| 3. Progressive Disclosure | `skills/README.md`, `core/README.md` | `skills.json` injects metadata only; conditional rules stay path-only (`R1`, `R2`) | Manual pointer following |
| 4. Context Checkpoints | `templates/CONTEXT_HANDOFF.md` (`PART A`) | `context-engineering` skill + `architect`/`orchestrator` (`R10`) | Manual checkpoint drafting |
| 5. Context Handoff | `templates/CONTEXT_HANDOFF.md` (`PART B`) | Scoped briefs passed to isolated subagents (`R5c`) | Manual Markdown paste across sessions |
| 6. Context Compaction | `workflows/CONTEXT_HANDOFF.md` | Native `agy conversations compact` (`--help` verified only) + TUI `/compact` (not run) | Manual `PART A` compaction summary; native compaction was **not** executed during Phase 5C |
| 7. Session & Interruption Recovery | Verify-first protocol | `--continue`, `--resume`/`--conversation`, `agy conversations list` (`--help` verified only) | Manual verify-first git/file inspection; full runtime session resume was **not** executed during Phase 5C |
| 8. Context Drift Prevention | Scope & Invariant Anchor | `core-governance.md` + independent `code-reviewer` (`R10` planning/approval check) | Human diff review |
| 9. Context Budget Management | Byte proxies (`<= 24 KB` core) | `24 KB/file` & `20k`-token rules cap + `--output-format json` `usage` telemetry (`R3`/`R4` point observations—not proven token savings without baseline) | Report `Not Measured` if telemetry unavailable; cloud tokens ≠ local 8 GB RAM |
| 10. Cross-Agent Portability | Layer 1–2 plain Markdown | Zero vendor syntax inside `core/`, `workflows/`, `templates/`, `prompts/`, `skills/`, `agents/` | Other coding-agent adapters remain unverified until Phase 8 |

---

## 4. Installation, Activation, Update, Uninstall & Rollback

### Inside This Repository (Already Active)
No global configuration changes, dependencies, or elevated symlinks are needed. Launch `agy` from `<workspace-root>`:
- List custom agents: `agy agents`
- Inspect in TUI (optional manual check): `/skills`, `/agents`, `/context`, `/permissions`
- Run a specific role: `agy --agent architect`, `agy --agent mentor`, `agy --agent security-reviewer`

### Adopting in Another Project (Recommended Installer Pattern)
Use [scripts/install-framework.ps1](../../scripts/install-framework.ps1) (dry-run by default; see [docs/INSTALLATION.md](../../docs/INSTALLATION.md)):
1. Preview: `powershell -NoProfile -File scripts/install-framework.ps1 -TargetRepo <project-root> -Adapter antigravity -Language golang -IncludeSecurity`
2. Apply explicitly (`-Apply`): copies allowlisted canonical files into `<project-root>/.ai-workflow/`, generates target-relative `.agents/rules.json`, `skills.json`, `agents.json`, and `hooks.json` (resolving `..\.ai-workflow\scripts\agy-secret-guard.ps1`), and verifies SHA-256 hashes + relative links.
3. Live verification in Phase 8 confirmed `agy --agent architect` and `agy --agent mentor` load installed `.ai-workflow/` rules and roles cleanly inside an adopted disposable repository.

### Update, Uninstall & Rollback
- **Update:** Re-run `scripts/install-framework.ps1 -TargetRepo <project-root> ... -Apply` from an updated framework checkout.
- **Uninstall / Rollback:** Run `scripts/install-framework.ps1 -TargetRepo <project-root> -Rollback` (removes only hash-verified unmodified installer files and preserves user edits). Zero global `~/.gemini/` settings are modified.
