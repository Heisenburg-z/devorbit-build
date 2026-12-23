import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const examples = JSON.parse(await readFile(new URL('./fixtures/examples.json', import.meta.url), 'utf8'));

// AI/ML track extension point: replace this safe fallback with a tiny local
// classifier (e.g. keyword scoring or token frequencies based on training).
export function classify(text, training = examples.training) {
  return 'unknown';
}

// Baseline shows accuracy only. Track goal: per-class results, including
// unknown and a concise discussion of errors. Do not train on evaluation rows.
export function evaluate(classifier = classify, rows = examples.evaluation) {
  const predictions = rows.map(row => ({
    expected: row.label,
    predicted: classifier(row.text),
  }));
  const correct = predictions.filter(row => row.expected === row.predicted).length;
  return { correct, total: predictions.length, accuracy: predictions.length ? correct / predictions.length : 0, predictions };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  console.log(JSON.stringify(evaluate(), null, 2));
}
