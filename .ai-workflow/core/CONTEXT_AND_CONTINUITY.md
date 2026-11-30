# Context Engineering & Continuity Protocol

> **Precedence Tier:** `Tier 4 — Context & Execution Discipline`
>
> Defines how agents manage context budgets, clarify ambiguous requests, recover from interruptions, and hand off state cleanly across sessions.

---

## 1. Context-Window Consumption vs. Local Machine RAM

Never conflate these two independent resource dimensions:

- **Model Context Window & Token Consumption:** Model-side capacity holding instructions, rules, history, file reads, and tool outputs. Excess context dilutes attention, raises latency, risks truncation, and consumes quota.
- **Local Machine RAM Usage:** Host OS memory used by local processes (editors, CLI clients, language servers, containers, daemons, concurrent subprocesses). **Reducing model context tokens does not directly reduce local RAM usage.**

Manage each dimension appropriately: keep prompts/rules concise for model attention and token budgets, and favor lightweight local tooling without unnecessary containers or heavy daemons for modest local hardware.

---

## 2. Progressive Disclosure & Context Efficiency

1. **Index First, Detail On Demand:** Keep always-loaded instructions small and structured as maps linking to specialized modules. Read detailed documents only when the active task requires them.
2. **Targeted Inspection:** Read only the relevant files or line ranges rather than dumping entire directories or long logs into context.
3. **No Redundant Duplication:** Reference canonical files instead of repeating identical rules across multiple documents.
4. **Clean Signal Over Noise:** Summarize verbose command output into key findings, preserving exact error details and file references needed for verification.

---

## 3. Prompt Clarification & Refinement

When a request is vague, underspecified, or internally inconsistent:

1. **Detect Gaps Before Acting:** Check whether scope, constraints, target artifacts, acceptance criteria, or security boundaries are unclear.
2. **Ask Targeted Questions:** Present concise, specific clarifying questions—preferring concrete options with a clear recommendation—rather than guessing silently on high-impact decisions.
3. **Refine Into an Actionable Spec:** Restate the clarified goal, explicit boundaries, and measurable acceptance criteria before making state-changing edits.
4. **Avoid Unnecessary Friction:** For trivial, unambiguous, read-only lookups, proceed directly without over-questioning.

---

## 4. Session Recovery & Interruption Recovery

Long or multi-step tasks may be paused, canceled, or resumed in a new session. Always follow this recovery sequence:

1. **Verify Repository State First:** Before resuming or proposing changes, inspect actual workspace files, branch/commit status, staged vs. untracked changes, and current project status docs.
2. **Reconcile Docs Against Reality:** If status documentation lags behind actual repository state, report the discrepancy honestly rather than assuming the docs are current.
3. **Preserve Completed Work:** Never recreate, overwrite, or discard already-completed, valid artifacts simply because a later step was interrupted.
4. **Resume From the Exact Stopping Point:** Identify completed steps, pending steps, and any partially completed work, then continue cleanly from where execution stopped.
5. **Respect Approval Boundaries on Recovery:** Re-confirm human approval before resuming any state-changing or sensitive operation.

---

## 5. Structured Context Handoff

When ending a milestone, approaching context limits, or transitioning across sessions or agents, provide a compact handoff capturing:

- **Current Phase & Goal:** Active objective and operating mode.
- **Verified State:** Branch, latest commit, clean vs. dirty working tree, and key modified/created files.
- **Completed & Verified Work:** What passed objective checks (and who ran them).
- **Open Risks, Limitations & Unverified Items:** Remaining gaps or assumptions.
- **Exact Next Actionable Step:** Clear starting point for the next session without re-reading raw chat history.
