# Operational Context Engineering Prompts

> **Layer:** `Layer 2 — Capability & Domain` | **Index:** [prompts/README.md](./README.md) | **Primary Workflow:** [CONTEXT_HANDOFF.md](../workflows/CONTEXT_HANDOFF.md)
>
> Reusable manual invocation patterns operationalizing [core/CONTEXT_AND_CONTINUITY.md](../core/CONTEXT_AND_CONTINUITY.md) without claiming automated runtime loading or unmeasured token metrics.

---

## 1. Selective Context Discovery (Read-Only Start)

```text
Mode: <Development Mode | Learning Mode> (Conversation language: <LANGUAGE>).
Load selectively: core/README.md, core/SAFETY_AND_GOVERNANCE.md, core/CONTEXT_AND_CONTINUITY.md, and workflows/README.md.
Read-only discovery only: do not modify files or dump the entire repository.
Inspect only <INDEX_OR_STATUS_DOCS> and current version-control status to report:
1. Verified repository checkpoint (branch, latest commit, clean/dirty state).
2. Discrepancies between documentation and actual workspace files.
3. Minimal recommended file list to load next for <TARGET_TASK>.
Stop for confirmation before loading additional files or making changes.
```

---

## 2. Mid-Session Compact Checkpoint & Compaction

```text
Mode: <Development Mode | Learning Mode> (Conversation language: <LANGUAGE>).
Load selectively: core/README.md, core/SAFETY_AND_GOVERNANCE.md, core/CONTEXT_AND_CONTINUITY.md, workflows/CONTEXT_HANDOFF.md, and templates/CONTEXT_HANDOFF.md.
Read-only posture. Verify actual workspace state before summarizing (never rely on memory alone).
Produce PART A (Compact Checkpoint & Compaction Summary) of templates/CONTEXT_HANDOFF.md:
- Preserve verified facts, active constraints, unresolved decisions, verification evidence (with attribution), current approval status, and exact next safe action.
- Drop verbose logs and redundant prose.
- Do not claim actual token counts unless measured by host telemetry, and state clearly that prior approvals do not auto-authorize new sensitive actions.
```

---

## 3. Context Drift Audit & Realignment

```text
Mode: <Development Mode | Learning Mode> (Conversation language: <LANGUAGE>).
Load selectively: core/README.md, core/SAFETY_AND_GOVERNANCE.md, core/CONTEXT_AND_CONTINUITY.md, and workflows/CONTEXT_HANDOFF.md.
Read-only audit. Compare our current work (<CURRENT_DIFF_OR_FILE_LIST>) against:
- Approved Acceptance Criteria: <AC_REF>
- Explicit Out-of-Scope Boundaries: <OUT_OF_SCOPE_LIST>
- Tier 1-2 Safety & Protected Invariants: <PROTECTED_INVARIANTS>
Report: (1) Aligned items, (2) Any scope/architecture/context drift detected, and (3) Minimal corrective actions required before proceeding.
```

---

## 4. Session & Interruption Recovery

```text
Mode: <Development Mode | Learning Mode> (Conversation language: <LANGUAGE>).
Load selectively: core/README.md, core/SAFETY_AND_GOVERNANCE.md, core/CONTEXT_AND_CONTINUITY.md, and workflows/CONTEXT_HANDOFF.md.
A previous task was interrupted or paused. Follow the Verify-First Recovery Protocol strictly:
1. Inspect actual workspace files, branch, commits, staged/unstaged/untracked state, and status docs.
2. Reconcile any discrepancy between the prior handoff/checkpoint below and actual repository state.
3. Identify completed valid work to preserve (do not recreate or overwrite it), partially completed work, and exact pending steps.
4. Propose the exact next safe action and stop for fresh human approval before mutating files or running sensitive commands.
Prior Checkpoint / Context:
<PRIOR_CHECKPOINT_OR_STATUS>
```

---

## 5. Full Cross-Session / Cross-Agent Portable Handoff

```text
Mode: <Development Mode | Learning Mode> (Conversation language: <LANGUAGE>).
Load selectively: core/README.md, core/SAFETY_AND_GOVERNANCE.md, core/CONTEXT_AND_CONTINUITY.md, core/OPERATING_MODES.md, core/PREFERENCES.md, workflows/CONTEXT_HANDOFF.md, and templates/CONTEXT_HANDOFF.md.
Read-only posture. Verify live repository state first.
Complete PART A and PART B of templates/CONTEXT_HANDOFF.md so work can resume cleanly in a fresh session or another AI coding agent.
Requirements:
- Plain UTF-8 Markdown with relative paths only (no vendor syntax, secrets, personal paths, or raw transcripts).
- Include the exact minimal Selective Context Load List for the next session.
- State explicitly that this handoff does not carry over authorization for new sensitive or version-control write actions, and note honestly whether cross-agent compatibility is unverified.
```
