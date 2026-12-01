// The Funniest Thing Your Washing Machine Would Say — one line, at most
// 280 characters: first-person, from inside the drum.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), 'Spin cycle is done: your shirt is a crop top now, your dignity is in the lint trap, and I regret nothing.');
