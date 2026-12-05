# Card Data Contract

The app loads one JSON array from `cards.json` over the same HTTP origin.
The array contains at least eight cards.

Each card has this shape:

```json
{
  "id": "card-01",
  "front": "A study prompt",
  "back": "The answer"
}
```

## Validation

- The document is valid JSON and its top-level value is an array.
- Every card has a unique, non-empty string `id`.
- `front` and `back` are non-empty strings after trimming.
- `front` and `back` contain different text after trimming.
- The deck has at least eight valid cards.

If the file cannot be loaded or parsed, or any card violates these rules, the
app MUST report a clear error and MUST NOT start a partial session.

## Ownership and lifetime

This file is the single source of card content. Study classifications and
progress are session state and are not written back to the card data.
