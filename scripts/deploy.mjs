import { copyFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const source =
  resolve('dist/morgana-cards.js');

const destination =
  'X:\\www\\dev\\morgana-cards\\morgana-cards.js';

await mkdir(
  dirname(destination),
  { recursive: true }
);

await copyFile(
  source,
  destination
);

console.log(
  `Deployed:\n${source}\n→ ${destination}`
);