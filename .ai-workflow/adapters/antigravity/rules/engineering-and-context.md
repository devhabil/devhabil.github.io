---
trigger: model_decision
description: Apply when performing software engineering analysis, implementation planning, testing, code review, security review, pull request drafting, or session context handoff and recovery.
---

# Antigravity Adapter Rule: Engineering Standards & Context Continuity

Load the canonical Layer 1 and Layer 2 references on demand instead of duplicating them here:

- **Engineering Baseline:** [core/ENGINEERING_STANDARDS.md](../../../core/ENGINEERING_STANDARDS.md)
- **Context & Continuity Protocol:** [core/CONTEXT_AND_CONTINUITY.md](../../../core/CONTEXT_AND_CONTINUITY.md)
- **SDLC Procedures & Contracts:** [workflows/README.md](../../../workflows/README.md), [templates/README.md](../../../templates/README.md), and [prompts/README.md](../../../prompts/README.md)
- **Portable Skills & Roles:** [skills/README.md](../../../skills/README.md) and [agents/README.md](../../../agents/README.md)

## Selective Execution Rules

1. Read only the single matching workflow/skill and paired template for the active stage.
2. Follow **Single-Agent First**; use bounded acyclic delegation (`depth <= 1`) only when separation of duties or multi-stage complexity justifies it.
3. Never claim actual token counts unless observed via genuine host runtime telemetry; otherwise report `Not Measured` and use file-size proxies.
4. Inspect untracked files directly before staging or declaring a review complete.
