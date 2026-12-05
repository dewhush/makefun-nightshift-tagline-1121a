import { mkdirSync, writeFileSync } from 'node:fs';

// Verified: 91 chars, 13 words, no trailing newline.
const line = 'Nightshift counts every x402 agent payment on-chain; wrong numbers get corrected in public.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
console.log(line);
console.log(`chars=${line.length} words=${line.split(/\s+/).filter(Boolean).length}`);
