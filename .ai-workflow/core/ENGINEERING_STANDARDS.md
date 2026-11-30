# Universal Engineering Standards

> **Precedence Tier:** `Tier 4 — Universal Engineering Baseline`
>
> Language-agnostic software engineering discipline shared across all projects and operating modes. Language-specific idioms, syntax, and tooling belong outside `core/` in opt-in language profiles.

---

## 1. Core Engineering Principles

1. **Separation of Concerns:** Keep each module, function, and document focused on a single, well-defined responsibility with explicit boundaries.
2. **Single Source of Truth:** Avoid duplicating business rules, architectural invariants, or instructions across files; link or reference canonical sources instead.
3. **Simplicity Over Premature Abstraction:** Favor the smallest maintainable design that satisfies verified requirements. Introduce abstractions only when repeated real needs justify them.
4. **Explicit Contracts:** Define clear inputs, outputs, preconditions, error behaviors, and side effects at module boundaries.
5. **Reversibility & Small Steps:** Prefer incremental, reviewable changes over sweeping, hard-to-audit rewrites.

---

## 2. Requirements & Acceptance Criteria

Before writing implementation code or non-trivial configuration:

1. **Understand the Goal:** Identify the problem being solved, the target user or caller, and explicit out-of-scope boundaries.
2. **Define Measurable Acceptance Criteria:** Express "done" as objective, verifiable conditions (observable outputs, boundary cases, error handling, and constraints)—not vague aspirations.
3. **Surface Ambiguities Early:** Flag missing requirements, conflicting constraints, or risky edge cases before modifying files (see [CONTEXT_AND_CONTINUITY.md](./CONTEXT_AND_CONTINUITY.md)).
4. **Plan Before Mutating State:** For multi-file or architectural work, outline affected files, key trade-offs, and verification steps for human review before implementation.

---

## 3. Code Quality & Maintainability

1. **Clarity First:** Choose descriptive, domain-accurate names and straightforward control flow over clever shortcuts.
2. **Minimal, Focused Diffs:** Change only what the approved task requires. Avoid unrelated refactoring, formatting churn, or speculative features unless requested.
3. **Defensive Boundary Handling:** Validate untrusted inputs at system boundaries, handle failure paths explicitly, and fail safely with actionable diagnostics rather than swallowing errors silently.
4. **No Dead Artifacts:** Remove obsolete code, unused placeholders, and stale documentation references when superseded.
5. **Document *Why*, Not Just *What*:** Record non-obvious architectural trade-offs and constraints in decision logs or concise comments; let clean structure explain the *what*.

---

## 4. Testing & Objective Verification

1. **Verification Matches Risk:** Every meaningful change requires proportionate verification—automated tests where available, or explicit static/manual checks when automated suites do not yet exist.
2. **Cover Core Paths & Edge Cases:** Verify expected behavior, boundary inputs, failure conditions, and regressions rather than only happy-path cases.
3. **Isolate Side Effects:** Keep tests deterministic, repeatable, and free of hidden dependencies on personal environments or external paid services.
4. **Evidence Over Confidence:** Report exact checks executed, observed outcomes, and any unverified areas or test gaps. Never substitute plausible reasoning for actual verification (see [SAFETY_AND_GOVERNANCE.md](./SAFETY_AND_GOVERNANCE.md)).
5. **Review Before Closure:** Inspect diffs, formatting/whitespace cleanliness, documentation links, and alignment with acceptance criteria before declaring a task ready for human review.
