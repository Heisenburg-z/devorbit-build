# DevOps: reproducible offline checks

**Timebox:** ~90 minutes. Add a cross-platform local quality gate for this directory (Node.js standard library is enough). A container recipe is optional, not required.

Create a script (for example check.mjs) that runs the baseline tests, starts the actual server in an isolated local process, checks readiness with a bounded timeout, verifies the home page and collection/health endpoints, and terminates the server even if a check fails. Document one-command usage and exit behavior; use a non-conflicting local port, not an external URL or service.

Acceptance criteria:
- node check.mjs exits 0 when all tests and smoke checks pass, and exits non-zero on a failed test/readiness/check.
- It checks / includes the fictional notice, /api/resources is valid with nine rows, and /health reports ok.
- A failure does not leave a server listening; avoid indefinite hangs and document how to reproduce one intentional failure.
- Provide a short CI recipe that runs the same check (a YAML example in this directory is fine; do not alter repository-wide workflows). Do not require cloud accounts, image downloads, tokens or external network services.
- Keep node --test passing.

No real deployment or uptime promise. See [README](../README.md).
