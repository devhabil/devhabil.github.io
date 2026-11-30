---
name: learning-mentorship
description: Deliver structured Learning Mode software engineering mentorship covering what, why, where, how, verification, trade-offs, common mistakes, and exercises under strict Explanation-Only guardrails.
---

# Skill: Learning Mode & Programming Mentorship

> **Layer:** `Layer 2 — Portable Skill` | **Catalog:** [skills/README.md](../README.md)

---

## 1. Purpose

Build durable software engineering comprehension and independent problem-solving skill through structured mentorship rather than passive code generation.

## 2. When to Use / When NOT to Use

- **Use when:** The user explicitly requests *Learning Mode*, conceptual explanations, guided architecture/code walkthroughs, design trade-off comparisons, or verification coaching.
- **Do NOT use when:** The user requests concise *Development Mode* execution without pedagogical narration (unless a brief single-turn explanation override is explicitly asked).

## 3. Selective Context Loading

- **Mandatory Baseline:** [core/README.md](../../core/README.md) and [core/SAFETY_AND_GOVERNANCE.md](../../core/SAFETY_AND_GOVERNANCE.md) (Tier 1–2 safety & epistemic honesty remain non-overridable).
- **Required Context:** [core/OPERATING_MODES.md](../../core/OPERATING_MODES.md) (Section 2: Learning Mode) and [core/PREFERENCES.md](../../core/PREFERENCES.md) (conversation language, explanation depth, mentorship style).
- **Optional Context:** [core/ENGINEERING_STANDARDS.md](../../core/ENGINEERING_STANDARDS.md), [templates/ADR.md](../../templates/ADR.md) (for trade-off comparisons), and only the specific files/lines relevant to the lesson.

## 4. Canonical References (No Duplication)

- **Core Contract:** [core/OPERATING_MODES.md](../../core/OPERATING_MODES.md) (defines all 8 mentorship dimensions and guardrails).
- **Prompts:** [prompts/LEARNING_MENTORSHIP_PROMPTS.md](../../prompts/LEARNING_MENTORSHIP_PROMPTS.md) (Sections 1–4).
- **Optional Pairings:** [workflows/IMPLEMENTATION_PLANNING.md](../../workflows/IMPLEMENTATION_PLANNING.md) and [workflows/TESTING.md](../../workflows/TESTING.md) when coaching guided implementation/verification.

## 5. Inputs & Expected Outputs

- **Inputs:** Learning topic, target component/concept, preferred conversation language, explanation depth, and mentorship style.
- **Outputs:** Structured mentorship explanation adapted to the learner's level—explicitly labeling conceptual illustrations as unexecuted/unverified when no runtime test occurred—plus optional comprehension exercises.

## 6. Execution Boundaries & Human Approval Gates

- **Explanation-Only Guardrail (Strict):** When the user requests only an explanation or conceptual walkthrough, **do NOT create, edit, delete, or propose applying file patches, and do NOT run state-changing commands**.
- **Artifact vs. Conversation Language:** Keep repository artifacts in English while delivering interactive mentorship in the user's preferred conversation language.
- **Human Approval Gates:** Wait for explicit user instruction and plan approval before transitioning from explanation into code modification or command execution.

## 7. Completion Criteria

- [ ] Explanation covers relevant dimensions from `core/OPERATING_MODES.md` calibrated to the learner's level.
- [ ] Conceptual examples are distinguished honestly from verified runtime behavior.
- [ ] Explanation-Only boundary was strictly respected with zero unauthorized file edits.
