import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entryPath = join(outputDir, 'entry.txt');
const excuse = 'First the dog ate it. Then the printer jammed. Then the cat sat on the router. At some point you take the hint.';

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, excuse + '\n', 'utf8');

try {
  const output = readFileSync(entryPath, 'utf8');
  const line = output.slice(0, -1);
  if (!output.endsWith('\n') || /[\r\n\u0085\u2028\u2029]/u.test(line)) {
    throw new Error('Expected a single line followed by one newline.');
  }

  const characterCount = [...line].length;
  if (characterCount < 1 || characterCount > 120) {
    throw new Error(`Expected 1 to 120 characters, found ${characterCount}.`);
  }
} catch (error) {
  console.error('Could not verify entry.txt:', error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
