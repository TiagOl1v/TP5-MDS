# Study Interaction Contract

## Study state

- On a valid deck, show exactly one card, initially front-side up.
- The card is an interactive control. Activating it by pointer or keyboard
  alternates between its front and back.
- The "sei" and "rever" actions are unavailable until the back is revealed.
- Choosing either classification records it once and advances to the next
  unanswered card, front-side up.
- Show progress as classified cards over total cards; update it after each
  classification.

## Shuffle

- Before any card is classified, shuffle the full deck and display its first
  card.
- During a session, keep the current card and visible side; preserve all
  classifications and randomize only the remaining unanswered cards.
- If only one unanswered card remains, shuffle leaves the session unchanged.

## Completion and restart

- After the final classification, replace the study card with a summary of
  "sei" and "rever" counts.
- The summary counts MUST add up to the total deck size.
- Restart clears all classifications, restores the original card order, resets
  progress to 0/N, and displays the first card front-side up.

## Accessibility and feedback

- All actions are operable by keyboard as well as pointer or touch.
- Essential pointer targets are at least 24 by 24 CSS pixels.
- At 320 px viewport width, all essential controls remain visible and usable
  without horizontal scrolling.
- A failed or invalid deck load produces a clear error state instead of an
  incomplete study session.
