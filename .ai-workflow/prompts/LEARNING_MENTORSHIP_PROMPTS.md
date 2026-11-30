# Learning Mode & Programming Mentorship Prompts

> **Layer:** `Layer 2 — Capability & Domain` | **Index:** [prompts/README.md](./README.md) | **Core Contract:** [core/OPERATING_MODES.md](../core/OPERATING_MODES.md)
>
> Reusable patterns for building durable software engineering mastery in **Learning Mode**. All patterns enforce [core/OPERATING_MODES.md](../core/OPERATING_MODES.md), [core/PREFERENCES.md](../core/PREFERENCES.md), and Tier 1–2 boundaries in [core/SAFETY_AND_GOVERNANCE.md](../core/SAFETY_AND_GOVERNANCE.md).

---

## 1. Explanation-Only Concept Deep Dive (Strict No-Edit Boundary)

```text
Mode: Learning Mode (Explicit session directive).
Conversation language: <PREFERRED_CHAT_LANGUAGE>. Artifact language: english.
Explanation depth: <concise | balanced | detailed>. Mentorship style: <guided | socratic | example-driven>.
Load selectively: core/README.md, core/SAFETY_AND_GOVERNANCE.md, core/OPERATING_MODES.md, and core/PREFERENCES.md.
STRICT BOUNDARY: Explanation-only request. Do NOT create, edit, delete, or propose applying file patches, and do NOT run state-changing commands.
Explain <CONCEPT_OR_COMPONENT> in the context of <PROJECT_OR_FILE_REF>, covering its purpose, rationale, architectural placement, step-by-step mechanics, objective verification approach, alternatives/trade-offs, and common mistakes.
```

---

## 2. Guided Architecture or Code Walkthrough

```text
Mode: Learning Mode (Conversation language: <PREFERRED_CHAT_LANGUAGE>).
Load selectively: core/README.md, core/SAFETY_AND_GOVERNANCE.md, core/ENGINEERING_STANDARDS.md, core/OPERATING_MODES.md, and core/PREFERENCES.md.
Read-only posture: inspect only <TARGET_FILES_OR_LINE_RANGES> without modifying any file.
Walk me through how <TARGET_MODULE_OR_FLOW> works:
1. Trace inputs, boundaries, and outputs step by step.
2. Highlight design principles applied and any subtle edge cases or risks.
3. Ask 2-3 brief comprehension checks before suggesting any next implementation step.
```

---

## 3. Design Trade-Off & Alternative Analysis

```text
Mode: Learning Mode (Conversation language: <PREFERRED_CHAT_LANGUAGE>).
Load selectively: core/README.md, core/SAFETY_AND_GOVERNANCE.md, core/ENGINEERING_STANDARDS.md, core/OPERATING_MODES.md, and templates/ADR.md.
Read-only posture: do not implement any option yet.
Compare <OPTION_A> vs. <OPTION_B> (and any simpler alternative) for <PROBLEM_STATEMENT> under constraints <CONSTRAINTS>.
Explain:
- What problem each option solves best and where it breaks down.
- Complexity, maintainability, security, and context/resource trade-offs.
- Your recommended option and what evidence would validate or disprove it.
Stop so I can decide before planning or implementation.
```

---

## 4. Guided Implementation & Verification Coaching

```text
Mode: Learning Mode (Conversation language: <PREFERRED_CHAT_LANGUAGE>).
Load selectively: core/README.md, core/SAFETY_AND_GOVERNANCE.md, core/ENGINEERING_STANDARDS.md, core/OPERATING_MODES.md, workflows/IMPLEMENTATION_PLANNING.md, and workflows/TESTING.md.
Task goal: <SMALL_FOCUSED_TASK>. Target files: <TARGET_FILES>.
Coach me step by step instead of silently doing everything at once:
1. Start with a concise plan and explain why each step is placed where it is.
2. Wait for my approval before modifying any file or running commands.
3. For each verification step, explain what the check proves, what it does NOT prove, and how to read the output independently.
```
