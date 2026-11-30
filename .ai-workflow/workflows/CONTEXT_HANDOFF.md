# Workflow: Context Handoff, Compaction & Recovery

> **Layer:** `Layer 2 — Capability & Domain` | **Paired Template:** [CONTEXT_HANDOFF.md](../templates/CONTEXT_HANDOFF.md) | **Invocation Pattern:** [CONTEXT_ENGINEERING_PROMPTS.md](../prompts/CONTEXT_ENGINEERING_PROMPTS.md)

---

## 1. Context Load Manifest (Selective Loading)

- **Always Applicable Baseline:** [core/README.md](../core/README.md) (6-tier precedence) and [core/SAFETY_AND_GOVERNANCE.md](../core/SAFETY_AND_GOVERNANCE.md) (privacy separation, HITL, epistemic honesty).
- **Stage-Specific Core:** [core/CONTEXT_AND_CONTINUITY.md](../core/CONTEXT_AND_CONTINUITY.md) (primary specification: progressive disclosure, compaction, recovery, handoff).
- **Conditional Core:** [core/OPERATING_MODES.md](../core/OPERATING_MODES.md) and [core/PREFERENCES.md](../core/PREFERENCES.md) to preserve active mode and style preferences across sessions.
- **Paired Template:** [templates/CONTEXT_HANDOFF.md](../templates/CONTEXT_HANDOFF.md) (supports both **Compact Checkpoint** and **Full Handoff**).
- **Scoped Task Inputs:** Actual repository/version-control status, project status doc, active plan/ticket, and verification evidence from the current session.

---

## 2. Purpose & When to Use

Operationalize context engineering manually across long tasks, session transitions, interruptions, and cross-agent transfers without relying on raw chat history or unverified runtime automation.

- **Use Compact Checkpoint mode when:** Completing a sub-phase, compacting a long session, or auditing for context drift mid-task.
- **Use Full Handoff mode when:** Ending a milestone, hitting context limits, switching sessions, or transferring work to another human or AI agent.
- **Use Recovery protocol when:** Resuming after an interruption, cancellation, or returning to an existing checkpoint.

---

## 3. Operational Modes & Step-by-Step Procedures

### A. Context Checkpoint & Signal-Over-Noise Compaction

1. **Verify Live State (Never Rely on Memory):** Inspect actual workspace state (branch, latest commit, clean/dirty/untracked files) before writing a checkpoint.
2. **Run Context Drift Audit:** Check active files and pending tasks against the approved ticket acceptance criteria, out-of-scope boundaries, and Tier 1–2 constraints. Flag any drift explicitly.
3. **Distill High-Signal State:** Preserve only verified facts, active constraints, unresolved decisions, verification evidence (with attribution), current approval status, and the exact next safe action. Drop verbose tool logs and redundant narration.
4. **Apply Honest Budget Framing:** Keep the checkpoint compact (project byte proxy `<= 3.5 KB`). Do **not** claim actual token counts unless host telemetry measured them, and never conflate cloud context tokens with local RAM.
5. **Output Compact Checkpoint:** Fill the **Compact Checkpoint** sections of [templates/CONTEXT_HANDOFF.md](../templates/CONTEXT_HANDOFF.md).

### B. Full Cross-Session / Cross-Agent Handoff

1. Complete Steps 1–4 above, then populate the additional **Full Handoff** sections of [templates/CONTEXT_HANDOFF.md](../templates/CONTEXT_HANDOFF.md): selective context load list for the next session, file inventory, architectural/decision pointers, and open risks/limitations.
2. **Ensure Cross-Agent Portability:** Keep output strictly plain UTF-8 Markdown with relative repository links and zero vendor syntax, proprietary tool IDs, secrets, or personal paths. Note honestly that practical cross-agent runtime compatibility remains unverified unless tested.

### C. Session & Interruption Recovery Protocol

1. **Verify Repository State First:** Inspect actual files, branch, commits, staged/unstaged/untracked changes, and status docs before acting.
2. **Reconcile Drift Honestly:** If a prior handoff or status doc lags behind actual repository state, treat the repository as source of truth and report every discrepancy.
3. **Preserve Completed Work:** Never recreate, overwrite, or discard valid completed artifacts because a later step stopped.
4. **Resume Safely:** Identify completed, partial, and pending items, then proceed from the exact stopping point.
5. **Re-Confirm Approvals:** **Never treat a prior handoff, old plan, or stale approval as automatic authorization for a new sensitive, destructive, or version-control write action.**

---

## 4. Mode Adaptation

- **Development Mode:** Produce dense, scannable checklists and exact file references with minimal prose.
- **Learning Mode:** Record concepts covered, open learning questions, and next mentorship focus alongside technical state ([core/OPERATING_MODES.md](../core/OPERATING_MODES.md)).

---

## 5. Human-in-the-Loop Checkpoints

- **Gate 1 (Sanitization Check):** Confirm the handoff contains no secrets, personal paths, or raw transcripts before saving or sharing.
- **Gate 2 (Fresh Recovery Authorization):** Re-obtain explicit human approval before resuming any state-changing or sensitive step.

---

## 6. Exit Criteria

- [ ] Handoff/checkpoint reflects verified repository state rather than unverified memory.
- [ ] Verified facts, constraints, unresolved decisions, approval status, evidence, drift checks, and next safe action are captured in [CONTEXT_HANDOFF.md](../templates/CONTEXT_HANDOFF.md).
- [ ] No stale approval is treated as active authorization; no automatic loading or unmeasured token metrics are claimed.
