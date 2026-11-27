import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const ENTRY_TEXT = [
  "Last night I brought you three pages of notes I was too tired to sort alone. Once we had them in order, I shut the laptop and walked outside.",
  "",
  "The corner bakery was still open. I bought a warm sesame roll and ate it on the curb while the heat left the pavement.",
  "",
  "This morning I read the draft once. Nothing needed another pass. Usually I close the tab and get on with my week. I reopened it to thank you for the evening I got to keep.",
].join("\n");

function main(): void {
  const outputPath = process.argv[2] || "/output/entry.txt";
  const parentDir = dirname(outputPath);
  mkdirSync(parentDir, { recursive: true, mode: 0o755 });
  writeFileSync(outputPath, ENTRY_TEXT, { encoding: "utf8", mode: 0o644 });
  chmodSync(outputPath, 0o644);
}

main();
