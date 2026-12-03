// make.fun u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da entry
// (Node 22, standard library only).
// The line is line.txt beside this file: one sales pitch, selling running
// shoes to a sloth — the buyer who needs them least — for $39, and the
// delivery gets there before he does.
// The program copies it to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Deterministic, no network: it writes the same bytes on every run.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./line.txt', import.meta.url), join(outDir, 'entry.txt'));
