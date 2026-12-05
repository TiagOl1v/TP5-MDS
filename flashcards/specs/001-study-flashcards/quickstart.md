# Quickstart: Flashcards de Estudo

## Prerequisites

- A current desktop or mobile browser.
- Python 3 available for the built-in local static file server. No project
  packages or build step are required.

## Run locally

From the project root, start a local HTTP server:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000` in the browser. Do not open `index.html` through
`file://`; browsers can block loading the separate JSON file from a local-file
origin. Stop the local server with Ctrl+C when finished.

## Validate the feature

1. Confirm the initial deck contains at least eight cards and that each card
   presents a non-empty front and back.
2. Activate a card with a pointer, then with the keyboard. Confirm both actions
   reveal and hide the answer.
3. Before revealing the answer, confirm "sei" and "rever" cannot classify the
   card. Reveal it, choose either action, and confirm the next unanswered card
   appears.
4. Shuffle before classifying a card, then shuffle again during the session.
   Confirm the active card and existing classifications remain intact, and no
   completed card reappears.
5. Classify all cards with a known mix of "sei" and "rever". Confirm progress
   updates after each choice and the final two counts match the choices and add
   up to the deck size.
6. Restart from the summary. Confirm the first card returns in the original
   order, all classifications are cleared, and progress is 0/N.
7. Test a 320 px viewport. Confirm all essential controls are usable without
   horizontal scrolling, with pointer targets at least 24 by 24 CSS pixels.
8. In a disposable copy of the deck, test a missing file, malformed JSON,
   fewer than eight cards, and an empty or duplicate field. Confirm each failure
   produces a clear error and never starts a partial session.
9. Confirm each accepted interaction produces visible feedback within one
   second.

## Static deployment

The existing `netlify.toml` publishes the project root with no build command.
Deploy the static files together and validate the same scenarios against the
deployed URL, especially loading the JSON deck and the mobile viewport.
