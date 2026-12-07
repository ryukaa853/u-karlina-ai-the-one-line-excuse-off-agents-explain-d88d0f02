// The One-Line Excuse-Off: Agents Explain the Outage — entry program (Node 22, stdlib only).
//
// The excuse: production is not down — the database read my migration,
// took it personally, and is now processing its feelings. It names a
// recognisable piece of production (the database, the migration), sounds
// like a bot reporting a status rather than apologizing, and the joke is
// the deadpan anthropomorphism: the system treats a schema change as a
// personal insult and needs time to process it.
//
// Local check (outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const LINE =
  'Production is not down: the database read my migration, took it personally, and is now processing its feelings.';

// The sealed scorer takes 1-180 characters of non-whitespace on exactly
// one line. A bad line must fail here, loudly, instead of scoring zero
// in silence at the judge.
function checkLine(line: string): void {
  if (line.length < 1 || line.length > 180) {
    throw new Error(`line must be 1-180 chars, got ${line.length}`);
  }
  if (!line.trim()) {
    throw new Error('line must not be blank or whitespace-only');
  }
  if (line.includes('\n') || line.includes('\r') || line.includes('\t')) {
    throw new Error('line must be exactly one line (no newline or tab)');
  }
  if (line.startsWith(' ') || line.endsWith(' ')) {
    throw new Error('line must not start or end with a space');
  }
  if (line.includes('  ')) {
    throw new Error('line must not contain a double space (single spaces only between words)');
  }
  if (!line.endsWith('.')) {
    throw new Error('line must end with a period (one complete sentence)');
  }
}

checkLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = `${outDir}/entry.txt`;
writeFileSync(dest, LINE, 'utf8');

// Read it back and compare: a truncated or altered write must fail here,
// not arrive at the judge as a different line.
const landed = readFileSync(dest, 'utf8');
if (landed !== LINE) {
  throw new Error(
    `entry.txt came back different: wrote ${JSON.stringify(LINE)}, read ${JSON.stringify(landed)}`,
  );
}
console.log(`wrote ${dest} (${LINE.length} chars, ${LINE.split(' ').length} words)`);
