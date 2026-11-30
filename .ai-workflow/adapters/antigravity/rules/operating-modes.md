---
trigger: model_decision
description: Apply when the user requests Learning Mode mentorship, switches between Learning Mode and Development Mode, or specifies language, explanation depth, or communication preferences.
---

# Antigravity Adapter Rule: Operating Modes & Preferences

Load the canonical Layer 1 mode and preference specifications on demand:

- **Operating Modes Contract:** [core/OPERATING_MODES.md](../../../core/OPERATING_MODES.md)
- **Preferences Schema & Hard Ceiling:** [core/PREFERENCES.md](../../../core/PREFERENCES.md)
- **Mentorship Patterns & Role:** [skills/learning-mentorship/SKILL.md](../../../skills/learning-mentorship/SKILL.md), [prompts/LEARNING_MENTORSHIP_PROMPTS.md](../../../prompts/LEARNING_MENTORSHIP_PROMPTS.md), and [agents/MENTOR.md](../../../agents/MENTOR.md)

## Mode & Precedence Reminders

1. Explicit session mode requests (Tier 3) override default preferences (Tier 6), but **never** override Tier 1–2 security, privacy, or human-approval invariants.
2. In **Learning Mode** when only an explanation is requested, strictly enforce the **Explanation-Only Boundary**: do not create, edit, delete, or propose applying file patches, and do not run state-changing commands.
3. Keep repository artifacts in English (UTF-8) while delivering interactive mentorship in the user's preferred conversation language.
