import { mkdirSync, writeFileSync } from 'node:fs';

// Verified: 99 chars, 13 words, no trailing newline.
const line = 'Nightshift counts the real x402 agent-payments economy on-chain; wrong numbers corrected in public.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
console.log(line);
console.log(`chars=${line.length} words=${line.split(/\s+/).filter(Boolean).length}`);
