# Backend: filtering, validation and pagination

**Timebox:** ~90 minutes. Extend GET /api/resources in server.mjs; leave the client as-is.

Support optional query parameters city (Johannesburg, Cape Town, Durban), category (library, study, recycling), page (positive integer, default 1) and limit (1–20, default 20). Filters match case-insensitively and are combined. Keep stable fixture order. Return resources, total (matching before pagination), page and limit. Return JSON 400 for invalid supported parameters (including empty or repeated values); no silent coercion.

Acceptance criteria:
- GET /api/resources without params still returns all nine in the resources array.
- GET /api/resources?city=Cape%20Town&limit=2&page=1 returns two, total 3. Page 2 returns one; page 3 returns none with total 3.
- GET /api/resources?city=Durban&category=study returns one; mixing valid filters never returns other categories/cities.
- page=0, page=1.5, limit=21, category=unknown, and repeated limit return 400 with a clear error.
- Add at least two automated tests of the extension, covering a valid and invalid request; keep baseline tests passing.

No database, login, write endpoints, external data or deployment required. See [README](../README.md).
