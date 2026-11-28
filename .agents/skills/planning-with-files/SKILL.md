---
name: planning-with-files
description: >-
  Enforces structured pre-implementation planning and specification using memory files.
  Use before undertaking non-trivial refactors, complex bug fixes, or new feature additions
  to create task_plan.md and findings.md, identify edge cases, and verify step-by-step.
---

# Planning with Files (Superpowers)

This skill eliminates chaotic coding, premature implementations, and forgotten requirements by enforcing a strict **Discovery $\to$ Plan $\to$ Execute $\to$ Verify** discipline using explicit filesystem memory files.

---

## 1. When to Trigger Planning with Files
Trigger this workflow automatically when:
* The user's request involves more than 2 files or complex refactoring.
* Designing a new landing page, database schema, or multi-step form.
* Fixing a deep-seated bug that has resisted quick patches.
* The user explicitly invokes planning (e.g., `/plan` or "hãy lập kế hoạch").

---

## 2. Working Memory Files

Create or maintain these two files in the artifact/scratch directory or repository root:

### 2.1 `task_plan.md` (The Blueprint)
Contains the exact execution checklist with status tracking:
```markdown
# Implementation Plan: [Feature/Task Name]

## Objectives & Success Criteria
- [ ] Criterion 1: User can do X without error Y
- [ ] Criterion 2: 100% of internal anchor links work

## Task Checklist
- [ ] Phase 1: Research & Baseline Audit
  - [ ] Inspect existing HTML files for selector patterns
- [ ] Phase 2: Core Refactor
  - [ ] Implement responsive layout in file A
  - [ ] Sync styling in file B
- [ ] Phase 3: Verification
  - [ ] Run automated script to test anchors
  - [ ] Test mobile viewport at 375px
```

### 2.2 `findings.md` (Knowledge & Decisions)
Captures key discoveries, architectural decisions, and trade-offs discovered during exploration:
```markdown
# Findings & Architecture Decisions

## Discovery 1: Layout Container Widths
- The main wrapper uses max-w-[1536px] for 2K screens.
- Desktop breakpoint is set at xl (1280px) for the 2-column sidebar.

## Trade-off 2: Client-side Scrollspy vs Static Navigation
- Chosen IntersectionObserver with rootMargin: '-100px 0px -60% 0px' for accurate heading highlighting.
```

---

## 3. The 4 Rules of Execution
1. **Never Skip the Plan**: Even if a solution seems obvious, write down the 3-step checklist first.
2. **One Checkmark at a Time**: Never attempt multiple tasks in parallel without completing and verifying the previous step.
3. **Update Status in Real Time**: Change `[ ]` to `[x]` immediately after verifying each step.
4. **Preserve User Code**: Never delete working code, existing comments, or docstrings unless explicitly instructed.
