# Data Model: Flashcards de Estudo

## Card data

The static deck contains an ordered list of cards. The card format is specified
in [contracts/card-data.md](./contracts/card-data.md).

| Field | Type | Rules |
|-------|------|-------|
| `id` | String | Required, non-empty, and unique within the deck; stable across shuffles. |
| `front` | String | Required and non-empty after trimming; contains the study prompt. |
| `back` | String | Required and non-empty after trimming; contains the answer and differs from the front. |

The initial deck MUST contain at least eight valid cards. If the JSON is
unavailable, malformed, too small, or contains an invalid card, the session
does not start and the user receives a clear error message. The app does not
silently skip invalid cards, which could otherwise make progress and totals
misleading.

## Study session

| Attribute | Meaning |
|-----------|---------|
| Original card order | The loaded sequence, retained so restart can restore it. |
| Study order | Current sequence of cards not yet classified, plus the active card. |
| Current card | The one card shown to the user, or none when the session is complete. |
| Visible side | `front` or `back`; starts at `front` for each card. |
| Classification by card ID | `unanswered`, `know`, or `review`; stored only for the current session. |
| Progress | Number of classified cards divided by total valid cards; derived from classifications. |

The `know` and `review` counts are derived from the classification map rather
than stored separately. This keeps the final summary consistent with the
responses recorded for each card.

## State transitions

| State | Event | Next state |
|-------|-------|------------|
| Loading | Valid deck with at least eight cards | Study; show first card front-side up and progress at 0/N. |
| Loading | Missing, malformed, undersized, or invalid deck | Error; show a clear message and do not start a partial session. |
| Study, front visible | Reveal | Study, same card with back visible. |
| Study, back visible | Reveal | Study, same card with front visible. |
| Study, back visible | Choose `know` or `review` | Record one classification and show the next unanswered card front-side up. |
| Study | Shuffle before any classification | Randomize the full deck order and show its first card front-side up. |
| Study | Shuffle after classification | Keep the current card and side, preserve classifications, and randomize remaining unanswered cards. |
| Study | Shuffle when one unanswered card remains | Keep the session unchanged. |
| Study | Classify final unanswered card | Complete; show summary counts for `know` and `review`. |
| Complete | Restart | Clear classifications, restore original order, show first card front-side up, and reset progress to 0/N. |

## Derived values and invariants

- Total cards equals the number of valid cards in the loaded deck.
- Progress count equals the number of cards classified as `know` or `review`.
- Progress fraction is classified count divided by total cards; it is 0/N at
  session start and N/N at completion.
- Each card can contribute exactly one classification to the summary.
- Summary `know` + summary `review` equals total cards at completion.
- A card cannot be classified until its back has been revealed.
- Completed cards are not presented again during the same session.
- Restart clears all session classifications and restores the original order.
