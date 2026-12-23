# Frontend: accessible directory filters

**Timebox:** ~90 minutes. Start with the shared app and keep the API unchanged.

Add keyword search (resource name or description) and a category selector (all/library/study/recycling). Filter the loaded resources on the client, case-insensitively; both filters apply together. Add a clear-filters control. Keep the warning and existing loading/error behavior.

Acceptance criteria:
- Typing "BOOK" matches fictional records with "book" in the name or description.
- Selecting Recycling with an empty keyword shows only recycling entries (three).
- Selecting Recycling and entering "book" shows a clearly labelled empty state, not an error.
- Clearing the filters restores all nine examples.
- Inputs are labelled, keyboard operable, responsive, and results count is announced without moving focus.
- Explain how you tested these scenarios, at least one narrow viewport and keyboard navigation. Automated tests or a reproducible manual checklist are accepted.

No maps, auth, backend changes, database or paid UI library required. See the common rubric and submission instructions in [README](../README.md).
