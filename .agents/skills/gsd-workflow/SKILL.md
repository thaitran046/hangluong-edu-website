---
name: gsd-workflow
description: >-
  Activates the Get Shit Done (GSD) spec-driven development and context-engineering system.
  Use when the user requests GSD mode, when tackling large or multi-step features,
  or when managing long coding sessions to cut token waste by 50% and eliminate context rot.
---

# GSD (Get Shit Done) Workflow Framework

GSD is a disciplined meta-prompting and context-engineering workflow that keeps the AI agent operating in its peak reasoning zone (0–30% token capacity) by offloading state into structured markdown files and isolating subtasks.

---

## 1. The Core Philosophy
1. **Never Trust In-Context Memory for Long Runs**: Chat history rots after 40–50% context window. Always externalize state to disk.
2. **Spec First, Code Second**: Code written without an explicit written specification is technical debt.
3. **Atomic Execution**: Complete one sub-task, verify it with tests/inspections, document results, and commit before moving to the next.
4. **Subagent Delegation**: Heavy exploratory research and testing should be run in separate subagents to keep the orchestrator's context pristine.

---

## 2. GSD Working Memory Files
When GSD mode is activated for a project or non-trivial task, maintain these files in the project root or `.agents/gsd/`:

* `SPEC.md`: What we are building, acceptance criteria, and non-goals.
* `ROADMAP.md`: High-level milestones and ordered phases.
* `STATE.md`: Current active phase, what was just finished, what is currently running, and known blockers.
* `PLAN.md`: Atomic checklist for the current milestone with verifiable checkmarks `[ ]` and `[x]`.

---

## 3. The 5-Phase GSD Execution Loop

```mermaid
flowchart LR
    A["1. Discuss & Scope"] --> B["2. Spec & Plan"]
    B --> C["3. Execute (Subagent)"]
    C --> D["4. Verify & Test"]
    D --> E["5. Checkpoint & Commit"]
    E -->|Next Task| B
```

### Phase 1: Discuss & Scope
* Identify the true objective.
* Challenge assumptions and determine what is *out of scope*.

### Phase 2: Spec & Plan
* Write or update `SPEC.md` and `PLAN.md`.
* Break tasks into units of work that take ≤ 15 minutes each.

### Phase 3: Execute
* Implement the code for the specific checklist item only.
* Never touch unrelated files.
* Preserve existing comments, docstrings, and formatting.

### Phase 4: Verify
* Run automated verification scripts, linters, or anchor checkers.
* Inspect output visually or via command line.
* If a step fails, diagnose root causes immediately rather than guessing fixes.

### Phase 5: Checkpoint & Commit
* Update `STATE.md` with accomplishments.
* Mark items `[x]` in `PLAN.md`.
* Run git status, review diffs, and create clean, atomic commits.

---

## 4. Subagent Roles in GSD
* `gsd-planner`: Researches codebase and drafts `PLAN.md`.
* `gsd-executor`: Takes one atomic step from `PLAN.md` and writes the code.
* `gsd-verifier`: Audits the diff against acceptance criteria in `SPEC.md`.
