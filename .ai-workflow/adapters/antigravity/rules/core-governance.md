---
trigger: always_on
---

# Antigravity Adapter Rule: Core Governance Baseline

This Layer 3 adapter rule binds Antigravity CLI to the canonical Layer 1 Universal Core without duplicating or modifying `core/`.

## Canonical Governance Includes (Always Active)

@[Universal Core Index & 6-Tier Precedence](../../../core/README.md)

@[Safety, Security, Oversight & Epistemic Honesty](../../../core/SAFETY_AND_GOVERNANCE.md)

## Antigravity Windows 10 Runtime Guardrails

- **No OS Terminal Sandbox on Windows 10:** Treat every command as unsandboxed host execution. Require explicit human manual approval (`request-review`), prefer short individually reviewable commands, and never weaken runtime permission settings.
- **Progressive Disclosure:** Do not load the entire repository into every turn. Selectively load only the matching skill from [skills/README.md](../../../skills/README.md) and role blueprint from [agents/README.md](../../../agents/README.md).
- **Non-Enforceability Notice:** Markdown rules and role specs provide behavioral guidance; technical enforcement relies on Tier 1 runtime permissions and human approval.
- **No Stale Approvals:** Prior plans or handoffs never grant automatic authorization for new sensitive commands or version-control write operations.
