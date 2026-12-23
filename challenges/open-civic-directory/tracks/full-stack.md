# Full-stack: connect resource detail API and view

**Timebox:** ~90 minutes. Make the sample cards open a detail view using the server. No filter or pagination work is needed.

Implement GET /api/resources/:id (JSON { resource } for a matching fixture; JSON 404 for a missing resource). Add an accessible button/link on each card to request that resource by ID and display name, city, category, description and fictional step-free attribute in an in-page detail region. Include a way back to the list. Keep collection behavior and warning.

Acceptance criteria:
- GET /api/resources/r01 returns Blue Finch Reading Room; unknown id returns 404.
- Activating a detail control opens the matching resource; returning to the listing preserves the nine examples.
- Detail view shows loading, recoverable failure and missing-resource states; a delayed response from an earlier selection cannot overwrite a newer selection.
- Keyboard users can open/close a detail view and focus returns sensibly; no external data or real personal information.
- Add an automated API test and a reproducible manual client checklist. Baseline tests should pass.

No authentication, writes, framework migration, deployment or styling competition. See [README](../README.md).
