# Context Checkpoint & Handoff: `<PROJECT_OR_PHASE_ID>`

> **Workflow:** [CONTEXT_HANDOFF.md](../workflows/CONTEXT_HANDOFF.md) | **Handoff Type:** `<Compact Checkpoint | Full Handoff>` | **Active Mode:** `<Development Mode | Learning Mode>`
>
> **Authorization Notice:** This artifact transfers state only. **Never treat a prior handoff or stale approval as automatic authorization for any new sensitive, destructive, or version-control write action.**

---

## PART A — Compact Checkpoint & Compaction Summary *(Always Complete)*

### 1. Verified Live Repository State
- **Branch & Latest Commit:** `<BRANCH>` at `<COMMIT_HASH>` *(Remote sync: `<Synced | Ahead | Behind | Unknown>`)*
- **Working Tree:** `<Clean | Modified: N | Untracked: N>`
- **Doc-vs-Repo Drift Found:** `<None | List exact discrepancies>`

### 2. Active Goal, Constraints & Drift Anchor
- **Current Objective:** `<ACTIVE_PHASE_OR_TICKET_GOAL>`
- **Hard Constraints (Tier 1–2 & Scope):** `<E_G_NO_CORE_EDITS_NO_DEPS_NO_COMMIT_WITHOUT_APPROVAL>`
- **Context Drift Check:** `<On Track | Drift Detected — describe correction>`

### 3. Progress, Unresolved Decisions & Approval Status
- **Completed & Verified:** `<CONCISE_LIST_WITH_EVIDENCE_AND_ATTRIBUTION>`
- **Partially Completed / In Progress:** `<EXACT_STOPPING_POINT_OR_NONE>`
- **Unresolved Decisions / Open Questions:** `<DECISION_NEEDED_OR_NONE>`
- **Current Approval Status:** `<What was explicitly approved vs. what STILL requires fresh human approval>`

### 4. Exact Next Safe Action
- **Next Step:** `<SINGLE_CONCRETE_SAFE_ACTION_TO_RESUME_FROM>`
- **Recovery Rule:** Verify actual workspace state first; preserve completed files; re-confirm approvals before any mutation.

---

## PART B — Full Cross-Session / Cross-Agent Handoff *(Complete for Milestone or Session Transfer)*

### 5. Selective Context Load List (Next Session)
Load only these files first (do not dump the full repository):
1. `<FILE_1_E_G_CORE_README>`
2. `<FILE_2_E_G_ACTIVE_WORKFLOW>`
3. `<FILE_3_E_G_STATUS_OR_TARGET_FILE>`

### 6. Key File Inventory & Decision Pointers
- **Created / Modified Files:** `<EXACT_PATHS>`
- **Active Architecture Decisions:** `<ADR_IDS_OR_DOC_LINKS>`

### 7. Risks, Limitations & Portability Notes
- **Open Risks & Unverified Items:** `<REMAINING_GAPS>`
- **Budget & Runtime Honesty:** Context budget managed via selective loading and file-size proxies; actual token counts are `<Not Measured | Measured via host telemetry: VALUE>`. Cross-agent runtime compatibility is `<Unverified unless practically tested>`.
- **Learning Mode Continuity (If Active):** `<Concepts covered and next mentorship topic, or N/A>`
