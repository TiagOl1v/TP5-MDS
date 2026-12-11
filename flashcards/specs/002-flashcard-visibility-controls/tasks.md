---
description: "Implementation tasks for Visibilidade e controlos das cartas"
---

# Tasks: Visibilidade e controlos das cartas

**Input**: Design documents from `specs/002-flashcard-visibility-controls/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/study-interactions.md`, `quickstart.md`

**Tests**: No automated test runner or new test files are planned. Follow the repeatable browser validation in `quickstart.md`, as required by the project constitution.

**Organization**: Tasks are grouped by the prioritized user stories in `spec.md`.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Tasks can run in parallel because they edit different files and have no dependency on each other.
- **[Story]**: User-story label for story-specific tasks.
- Include exact project-relative file paths in every task.

## Phase 1: Setup

**Purpose**: Confirm the existing static-app setup before feature work; do not add dependencies or build tooling.

- [X] T001 Verify the documented local HTTP launch path and static entry point in `README.md`, `index.html`, and `cards.json`.

---

## Phase 2: Foundational

**Purpose**: Shared prerequisites that would block both stories.

No additional foundational code is required. The existing card/session state in `app.js` and shared page structure in `index.html` support both stories; complete T001 before implementation.

---

## Phase 3: User Story 1 - Ver apenas a face apresentada (Priority: P1)

**Goal**: Show legible text only on the card face currently presented, preserving the existing keyboard and touch flip interaction.

**Independent Test**: Follow steps 1-3 in `specs/002-flashcard-visibility-controls/quickstart.md`; verify both face directions by pointer/touch and keyboard, including at a 320 px viewport.

### Implementation for User Story 1

- [X] T002 [P] [US1] Verify the existing card-face styles in `styles.css` hide the inactive side and preserve readable mobile wrapping; refine only if validation finds a regression.
- [X] T003 [P] [US1] Verify the presented face and accessible state stay synchronized in `app.js` and `index.html`, following the canonical definitions of `CardFace.side`, `CardFace.text`, `CardFace.visible`, and `StudySession.visibleSide` in `specs/002-flashcard-visibility-controls/data-model.md`.
- [X] T004 [US1] Validate front/back visibility and keyboard/touch flipping using `specs/002-flashcard-visibility-controls/quickstart.md`; correct any related regressions in `styles.css`, `app.js`, or `index.html`.

**Checkpoint**: User Story 1 is complete when each face is legible only while presented and the same face is active to assistive technology.

---

## Phase 4: User Story 2 - Reconhecer quando baralhar não está disponível (Priority: P2)

**Goal**: Make the shuffle button’s visual state match whether it can produce a different order, and prevent activation when it cannot.

**Independent Test**: Follow steps 4-7 in `specs/002-flashcard-visibility-controls/quickstart.md`; verify the enabled state before classifying and with at least two reorderable cards, then verify the disabled state when fewer than two cards can change position.

### Implementation for User Story 2

- [X] T005 [P] [US2] Derive shuffle availability, update the button’s disabled state, and guard the shuffle action in `app.js` using the canonical definitions of `StudySession.unansweredCount`, `StudySession.shuffleableCount`, `StudySession.shuffleAvailable`, and `StudySession.complete` in `specs/002-flashcard-visibility-controls/data-model.md`.
- [X] T006 [P] [US2] Add a clearly distinguishable disabled appearance for the shuffle button in `styles.css`, keyed to its native disabled state.
- [X] T007 [US2] Validate the shuffle availability boundaries, blocked activation, completion, and restart using `specs/002-flashcard-visibility-controls/quickstart.md`; correct related regressions in `app.js`, `index.html`, or `styles.css`.

**Checkpoint**: User Story 2 is complete when the button is visibly and functionally disabled whenever fewer than two cards can be reordered, and is absent as an available study action at completion.

---

## Phase 5: Polish & Cross-Cutting Validation

**Purpose**: Verify the two stories together and preserve responsive, timely interaction.

- [X] T008 Run the full browser validation in `specs/002-flashcard-visibility-controls/quickstart.md` at desktop and 320 px widths; confirm no horizontal scrolling and that accepted face/button updates appear within one second.
- [ ] T009 Conduct a usability check with students using the button-state scenarios in `specs/002-flashcard-visibility-controls/quickstart.md`; verify that at least 90% identify availability from the button’s appearance.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: T001 has no prerequisites.
- **Foundational (Phase 2)**: No separate foundational task; existing app state and structure are reused.
- **User Story 1 (Phase 3)**: Starts after T001. T002 and T003 can run in parallel; T004 requires both.
- **User Story 2 (Phase 4)**: Follow User Story 1 to avoid simultaneous edits to the shared `app.js` and `styles.css` files. Within the story, T005 and T006 can run in parallel; T007 requires both.
- **Polish (Phase 5)**: T008 and T009 follow completion of both user-story validations.

### User Story Dependencies

- **User Story 1 (P1)**: No functional dependency on another story; recommended MVP.
- **User Story 2 (P2)**: No behavior dependency on User Story 1, but the stories edit shared files, so implement them sequentially when using one contributor.

### Parallel Opportunities

- **User Story 1**: T002 (`styles.css`) and T003 (`app.js`, `index.html`) can proceed in parallel.
- **User Story 2**: T005 (`app.js`) and T006 (`styles.css`) can proceed in parallel after User Story 1 is integrated.
- T001 is a standalone setup check. Do not run User Story 1 and User Story 2 implementation tasks concurrently because they share source files.

---

## Parallel Examples

### User Story 1

```text
Task: T002 Refine the card-face styles in styles.css.
Task: T003 Synchronize face rendering and accessible state in app.js and index.html.
```

### User Story 2

```text
Task: T005 Derive and enforce shuffle availability in app.js.
Task: T006 Style the disabled shuffle button state in styles.css.
```

---

## Implementation Strategy

### MVP First

1. Complete T001 and confirm the existing static app setup.
2. Deliver User Story 1 (P1) with T002-T004; validate the face-only visibility independently.
3. Deliver User Story 2 (P2) with T005-T007 before considering the feature complete.
4. Run T008 to verify the combined behavior and responsive experience, and T009 to verify the usability success criterion.

### Incremental Delivery

1. Complete User Story 1 as the first independently verifiable increment.
2. Add User Story 2 without changing card classification or progress behavior.
3. Run the full quickstart after both stories are integrated.

## Notes

- [P] marks only tasks that can safely edit separate files concurrently.
- No automated test framework or new test files are introduced; validation uses the project’s documented browser workflow.
- Every constrained data-model field used by the implementation has an explicit `data-model.md` citation in T003 or T005.
- T009 requires a student usability sample and cannot be inferred from code-level checks.

## Phase 6: Convergence

- [X] T010 Refactor the card flip so its 3D scene is not nested inside the native `<button>`, preserve accessible keyboard and touch activation, and verify both flip directions show only the presented face in Firefox and Chrome per US1/AC1–3, FR-001–002, and SC-001 (partial).
