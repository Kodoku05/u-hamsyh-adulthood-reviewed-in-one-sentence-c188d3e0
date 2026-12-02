import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const sentence = "Would not recommend: adulthood is paying full price to whisper 'we have food at home' to yourself in the grocery aisle.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Write UTF-8 text without a trailing newline.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), sentence, 'utf8');
