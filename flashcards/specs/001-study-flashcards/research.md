# Research: Flashcards de Estudo

## Decision 1: Serve the JSON deck over HTTP

**Decision**: Keep the cards in a separate static JSON file and load it from the
same origin as the app. Use a local HTTP server for development and the existing
static Netlify publish configuration for deployment.

**Rationale**: Modern browsers commonly give `file://` documents opaque origins,
so requests for local resources may fail with CORS errors. Fetching the deck over
HTTP is consistent in local development and static hosting. The existing
`netlify.toml` publishes the project root without a build command, so the HTML,
CSS, JavaScript, and JSON can be deployed together without a backend.

**Alternatives considered**:

- Open `index.html` directly with `file://`: rejected because browser security
  behavior can block local resource requests.
- Embed the card content in JavaScript: rejected because the project requires a
  separate JSON content source.
- Add a backend or a framework-based build: rejected because neither is needed
  for this static, single-user feature.

**Sources**:

- [MDN: CORS request not HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS/Errors/CORSRequestNotHTTP)
- [MDN: Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- Existing project configuration: `netlify.toml` publishes `.` with an empty
  build command.

## Decision 2: Use native controls for study actions

**Decision**: Make the card-reveal action and the "sei", "rever", shuffle, and
restart actions operable with native browser controls. Keep the essential
controls usable by keyboard and touch, with pointer targets at least 24 by 24
CSS pixels.

**Rationale**: The feature must work on mobile and keyboard operation is part of
the project constitution. Native button behavior supplies familiar keyboard
activation, while WCAG 2.2 requires keyboard access to functionality and sets a
minimum pointer target size of 24 by 24 CSS pixels (subject to defined
exceptions).

**Alternatives considered**:

- Make a non-interactive card element respond only to pointer clicks: rejected
  because it would require extra keyboard behavior and risk an inaccessible
  control.
- Add a UI or accessibility library: rejected because native controls satisfy
  the requirements without adding dependencies.

**Sources**:

- [MDN: `<button>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button)
- [W3C: WCAG 2.2 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)
- [W3C: WCAG 2.2 Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)

## Decision 3: Validate with repeatable browser scenarios

**Decision**: Do not add a test framework or build tooling. Validate the
acceptance scenarios with a repeatable browser guide covering the full study
flow, error handling, keyboard use, mobile viewport, and interaction response
time.

**Rationale**: This project has no application code or test runner yet, and the
constitution permits repeatable browser checks. Avoiding a new test dependency
keeps the static app simple while retaining measurable verification.

**Alternatives considered**:

- Add a JavaScript test runner and browser automation framework: rejected for
  the initial single-screen feature because it adds setup and dependencies.
- Rely only on source inspection: rejected because it cannot verify actual card
  interactions or responsive layout.

## Open Questions

There are no unresolved technical questions that block planning.
