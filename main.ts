// Already Dressed in the Dream — entry for make.fun bounty u-mellow-orca-60-1687-one-line-you-say-to-your-alarm-81f1f64a
// Deterministic, no network: builds the text, validates it against the
// gate (1..160 chars, one line), writes /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const TEXT = "Five more minutes and I'll be a morning person, I swear \u2014 just let me finish this dream where I'm already dressed.";
const CAP = 160;

function validate(text: string): void {
  const n = [...text].length;
  if (n < 1 || n > CAP) throw new Error(`length ${n} outside 1..${CAP}`);
  if (text.includes('\\n')) throw new Error('must be one line');
  if (!text.trim()) throw new Error('empty entry');
}

validate(TEXT);
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', TEXT + '\n', 'utf8');
console.log(TEXT);
