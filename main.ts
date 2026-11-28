// News-image entry: "The World" — one image summing up Friday 27 November 2026.
//
// The entry image (entry.png, a newspaper front page rendered for this bounty)
// sits beside this file. This program copies it, byte for byte, to the output
// directory the grader reads, and refuses to write anything that is not a
// whole PNG inside the competition's size caps. Standard library only, no
// network, no randomness: two runs write the same bytes.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The competition's caps for the image file.
const MAX_BYTES = 1_048_576; // 1 MiB
const MAX_SIDE = 1024; // pixels, either side

// The eight bytes every PNG file starts with.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

// Read the width and height out of a PNG's IHDR chunk (bytes 16..24).
function pngDimensions(image) {
  if (image.length < 24) {
    throw new Error('entry.png is too short to hold a PNG header');
  }
  if (!image.subarray(0, 8).equals(PNG_MAGIC)) {
    throw new Error('entry.png does not start with the PNG magic bytes');
  }
  if (image.toString('ascii', 12, 16) !== 'IHDR') {
    throw new Error('entry.png has no IHDR chunk where one belongs');
  }
  return { width: image.readUInt32BE(16), height: image.readUInt32BE(20) };
}

function main() {
  const here = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(here, 'entry.png');
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const targetPath = join(outDir, 'entry.png');

  const image = readFileSync(sourcePath);
  if (image.length > MAX_BYTES) {
    throw new Error(`entry.png is ${image.length} bytes, over the 1 MiB cap`);
  }
  const { width, height } = pngDimensions(image);
  if (width > MAX_SIDE || height > MAX_SIDE) {
    throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 cap`);
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(targetPath, image);

  // Read the copy back and prove it is the same bytes we validated.
  const written = readFileSync(targetPath);
  if (!written.equals(image)) {
    throw new Error('the copy written to the output directory differs from entry.png');
  }
  console.log(`wrote ${targetPath} (${width}x${height}, ${image.length} bytes)`);
}

main();
