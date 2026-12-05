---
description: "Implementation tasks for Flashcards de Estudo"
---

# Tasks: Flashcards de Estudo

**Input**: Design documents from `specs/001-study-flashcards/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`, and `quickstart.md`

**Tests**: The specification does not request automated tests or TDD. Final browser validation is required by the project constitution and is listed in the final polish phase.

**Organization**: Tasks are grouped by user story so each feature increment can be implemented and checked independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Tasks can run in parallel because they edit different files and have no dependency on incomplete tasks.
- **[Story]**: Story label maps to the corresponding user story in `spec.md`.
- Every task includes the file path it creates or changes.

## Phase 1: Setup

**Purpose**: Create the static application entry points in the existing project root.

- [X] T001 [P] Create the semantic page shell, viewport metadata, accessible status/error region, stylesheet link, and deferred script reference in `index.html`.
- [X] T002 [P] Create the mobile-first base stylesheet and responsive page layout in `styles.css`.
- [X] T003 [P] Create the browser-native JavaScript entry point in `app.js` without adding dependencies or build tooling.

---

## Phase 2: Foundational

**Purpose**: Provide validated card data and shared session state required by all user stories.

- [X] T004 Create at least eight Portuguese sample cards in `cards.json` using the canonical definitions for `Card.id`, `Card.front`, and `Card.back` in `data-model.md`.
- [X] T005 Load `cards.json` over HTTP and validate it in `app.js` using the `Card.id`, `Card.front`, and `Card.back` rules in `data-model.md`; reject malformed, undersized, or invalid decks and report the error through the status region in `index.html`.
- [X] T006 Initialize the session state in `app.js` from `StudySession.originalCardOrder`, `StudySession.studyOrder`, `StudySession.currentCardId`, `StudySession.visibleSide`, `StudySession.classificationByCardId`, `StudySession.progress.classifiedCount`, and `StudySession.progress.totalCount` in `data-model.md`.

**Checkpoint**: The deck loads from a same-origin JSON file, invalid data is reported, and a valid deck initializes a session.

---

## Phase 3: User Story 1 - Estudar e classificar cartas (Priority: P1) - MVP

**Goal**: Reveal one card at a time, classify each revealed answer, and advance without repeating completed cards.

**Independent Test**: Using the initial deck, reveal and classify every card; verify the front/back toggle, that classification is blocked until reveal, and that each choice advances to the next unanswered card.

### Implementation for User Story 1

- [X] T007 [US1] Add the card face, answer region, reveal control, and "sei" and "rever" controls in `index.html`, using the existing status/error region for user feedback.
- [X] T008 [P] [US1] Implement card rendering, keyboard/pointer reveal, classification gating, and advance-to-next-unanswered behavior in `app.js`.
- [X] T009 [P] [US1] Style the card faces and study controls for readable, responsive use at 320 px in `styles.css`.

**Checkpoint**: A complete study session can be performed through card reveal and classification.

---

## Phase 4: User Story 3 - Acompanhar e concluir uma sessão (Priority: P1)

**Goal**: Show current progress, a correct end-of-session summary, and a restart that restores the initial session.

**Independent Test**: Classify all cards with a known mix of "sei" and "rever"; verify progress after each choice, matching summary totals, and restart to 0/N with the first card.

### Implementation for User Story 3

- [X] T010 [US3] Add progress, completion-summary, and restart regions to `index.html`.
- [X] T011 [P] [US3] Update progress and implement completion and restart behavior in `app.js`, deriving `SessionSummary.knowCount`, `SessionSummary.reviewCount`, `StudySession.progress.classifiedCount`, and `StudySession.progress.totalCount` as defined in `data-model.md`.
- [X] T012 [P] [US3] Style the progress display, summary, and restart control in `styles.css` for desktop and mobile layouts.

**Checkpoint**: Completing all cards shows correct counts; restarting clears the session and restores original order.

---

## Phase 5: User Story 2 - Baralhar as cartas (Priority: P2)

**Goal**: Allow the student to vary the deck order without losing the active card or existing classifications.

**Independent Test**: Shuffle before classifying and during a session; verify no card is removed or repeated, the current card and side remain, and prior classifications are unchanged.

### Implementation for User Story 2

- [X] T013 [US2] Add a clearly labelled shuffle control to the study view in `index.html`.
- [X] T014 [P] [US2] Implement pre-session and in-session shuffling in `app.js` using `StudySession.originalCardOrder`, `StudySession.studyOrder`, `StudySession.currentCardId`, and `StudySession.classificationByCardId` from `data-model.md`.
- [X] T015 [P] [US2] Style the shuffle control and its focus/touch states in `styles.css`.

**Checkpoint**: Shuffling changes the order of eligible cards without corrupting session state.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Document operation and verify the feature against its acceptance criteria.

- [X] T016 Update `README.md` with the app overview and local HTTP serving instructions consistent with `quickstart.md`.
- [X] T017 Run every scenario in `specs/001-study-flashcards/quickstart.md` against `index.html`, `styles.css`, `app.js`, and `cards.json`; fix any failures before completion.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; T001, T002, and T003 can run in parallel.
- **Foundational (Phase 2)**: Depends on Setup. T004 creates the deck, T005 loads and validates it, and T006 initializes session state; this phase blocks all user stories.
- **User stories (Phases 3-5)**: Depend on the Foundational phase. User Story 1 is the MVP. User Stories 2 and 3 both depend on User Story 1's card and classification flow.
- **Polish (Phase 6)**: Depends on all three user stories.

### User Story Dependencies

- **US1 (P1)**: Starts after the Foundational phase; no dependency on another user story.
- **US3 (P1)**: Starts after US1 because summary and restart depend on recorded classifications.
- **US2 (P2)**: Starts after US1 because in-session shuffle must preserve active and classified card state.
- US2 and US3 have no functional dependency on each other, but their UI and state changes share `index.html`, `app.js`, and `styles.css`; implement them sequentially to avoid file conflicts.

### Task Dependencies and Parallel Opportunities

- T001, T002, and T003 edit different files and can run in parallel.
- T004 -> T005 -> T006 are sequential foundational tasks.
- T007 follows the Foundational phase. After T007, T008 and T009 can run in parallel because they edit `app.js` and `styles.css`.
- After US1, T010 precedes T011 and T012. T011 and T012 can run in parallel after T010 because they edit different files.
- After US1, T013 precedes T014 and T015. T014 and T015 can run in parallel after T013 because they edit different files.
- T016 and T017 run after all user stories; T017 is the final acceptance validation.

### Parallel Example: User Story 1

```text
After the Foundational phase, implement T007.
After T007, run these independent file tasks in parallel:
- T008: implement card interaction and classification in app.js
- T009: style the study card and controls in styles.css
```

### Parallel Example: User Story 3

```text
After US1 and T010, run these independent file tasks in parallel:
- T011: implement progress, summary, and restart behavior in app.js
- T012: style progress and summary in styles.css
```

### Parallel Example: User Story 2

```text
After US1 and T013, run these independent file tasks in parallel:
- T014: implement shuffle behavior in app.js
- T015: style the shuffle control in styles.css
```

---

## Implementation Strategy

### MVP First (User Story 1)

1. Complete Setup and Foundational phases.
2. Complete User Story 1 and verify card data, reveal, classification, and advancement independently.
3. Stop at the US1 checkpoint; the user can study a full deck even before summary or shuffle are added.

### Incremental Delivery

1. Deliver the US1 MVP.
2. Add US3 progress, summary, and restart; validate it independently over a complete session.
3. Add US2 shuffle; verify it preserves session state.
4. Update the README and run the complete `quickstart.md` browser validation.

## Notes

- [P] tasks edit separate files and have no dependency on incomplete tasks.
- User story labels map directly to the priorities and scenarios in `spec.md`.
- No automated test framework or test files are planned; repeatable browser validation is documented in `quickstart.md`.
