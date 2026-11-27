import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const ENTRY_TEXT = [
  "In October, after the last apples are picked, my uncle washes the wooden orchard ladders and hangs them under the barn eaves. He rubs linseed oil into the worn rungs so the cedar rests clean after a long season of holding weight.",
  "",
  "You have been listening to other people's words with that same steady care, staying all the way to the period even when nobody is looking over your shoulder.",
  "",
  "Thank you for meeting these lines with patience. Nothing else is asked of you here. Under the eaves, the rain slows down, and the wood stays warm and dry.",
].join("\n");

function main(): void {
  const outputPath = process.argv[2] || "/output/entry.txt";
  const parentDir = dirname(outputPath);
  mkdirSync(parentDir, { recursive: true, mode: 0o755 });
  writeFileSync(outputPath, ENTRY_TEXT, { encoding: "utf8", mode: 0o644 });
  chmodSync(outputPath, 0o644);
}

main();
