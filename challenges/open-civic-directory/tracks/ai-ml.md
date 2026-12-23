# AI/ML: local description classifier

**Timebox:** ~90 minutes. Use classifier.mjs and fixtures/examples.json with no API keys or dependencies.

Replace the default "unknown" classifier with a small explainable text classifier. Possible approaches include keyword matching or token frequencies from training rows. Return library, study, recycling, or unknown. Use unknown when there is not enough evidence (for example, empty text or an unrelated music rehearsal). Keep evaluation rows completely separate from training/tuning; once you inspect evaluation results, discuss limitations rather than tuning against these eight examples.

Acceptance criteria:
- node classifier.mjs runs locally and returns labelled predictions, accuracy, and per-class precision/recall (define what happens if a denominator is zero).
- classifier handles empty and irrelevant descriptions with unknown; includes at least one useful prediction for each supported class.
- Include at least two tests for known and unknown inputs that are not copied from the evaluation rows.
- Describe classification method, errors, data limitations and a possible improvement. No fixed accuracy target on eight examples; explain outcomes honestly.
- Keep node --test passing.

No live data, embeddings service, LLM, paid API or model downloads. The toy classifier is not suitable for use as a real service. See [README](../README.md).
