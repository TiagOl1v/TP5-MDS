<!--
Sync Impact Report
Version change: unversioned scaffold -> 1.0.0 (initial adoption)
Modified principles: empty template slots -> Native Web, JSON Data, Mobile-First UX, Learning Flow, Verifiable Quality
Added sections: Additional Constraints; Development Workflow
Removed sections: none
Follow-up TODO: confirm the original ratification date.
-->

# Flashcards de Estudo Constitution

## Core Principles

### I. Native Web Simplicity
The application MUST use HTML, CSS, and vanilla JavaScript without a framework.
New dependencies or build tooling require a demonstrated need and an approved
constitution amendment. This keeps the project small, understandable, and easy to
run in a browser.

### II. JSON as the Content Source
Flashcard content MUST be stored in a JSON file rather than duplicated in
application logic. The application MUST handle the documented card fields
consistently and report malformed or unavailable data clearly.

### III. Mobile-First, Accessible UX
The interface MUST be designed for small touch screens first and remain usable
across common viewport sizes. Controls MUST have clear labels and usable touch
targets; content MUST remain readable, keyboard-operable, and sufficiently
contrasted. Visual polish MUST NOT come at the expense of usability.

### IV. Complete Learning Flow
The study experience MUST make it clear how to reveal a card, record whether it
is known or needs review, follow progress, and finish or restart a session.
Shuffling MUST preserve valid cards and the session summary MUST reflect the
learner's recorded choices.

### V. Verifiable Quality
Changes MUST be checked against the feature's acceptance criteria. Tests or
repeatable browser checks MUST cover the study flow and relevant edge cases,
including invalid or unavailable card data. Validation MUST include a narrow
mobile viewport so layout and touch interactions are not assumed from desktop
behavior.

## Additional Constraints

The application is a browser-based study tool with JSON-backed cards. Keep
content, presentation, and interaction responsibilities distinct within the
existing project structure. Do not introduce a server, framework, or dependency
unless the need is documented and approved through the governance process.

## Development Workflow

Work MUST follow the project's Spec-Driven Development approach: define scope
and acceptance criteria before implementation, then verify the delivered
behavior against them. Reviews MUST check the Core Principles, acceptance
criteria, JSON data handling, and responsive behavior. Changes to study behavior
MUST be checked through the affected user flow, not only by inspecting source.

## Governance

This constitution governs project decisions and supersedes conflicting local
conventions. Amendments MUST be documented in the constitution, reviewed for
their effect on existing principles and project artifacts, and reflected in an
updated version and amendment date. Reviews MUST identify any non-compliant
change and either require correction or approve an explicit amendment before
integration.

Versioning follows semantic versioning: MAJOR for incompatible changes to
principles or governance, MINOR for new principles or materially expanded
requirements, and PATCH for clarifications that do not change policy. Compliance
MUST be checked during implementation and review; deviations require explicit
rationale and approval.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): original adoption date unknown | **Last Amended**: 2026-12-05
