import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BANNED_AI_WORDS = [
  "delve",
  "tapestry",
  "testament",
  "pivotal",
  "crucial",
  "vibrant",
  "showcase",
  "underscore",
  "landscape",
  "beacon",
  "silent partner",
  "tireless",
  "unwavering",
  "beyond words",
  "in a world",
  "its own kind of grace",
];

const BANNED_AI_PATTERNS = [
  /\bnot just\b[^.?!]*\bbut\b/i,
  /\bit is not\b[^.?!]*\bit is\b/i,
  /\u2014|\u2013/, // em dash or en dash
];

function countCodePoints(text: string): number {
  return [...text].length;
}

function runChecks(): void {
  const dir = mkdtempSync(join(tmpdir(), "thankful-test-"));
  try {
    const out1 = join(dir, "out1", "entry.txt");
    const out2 = join(dir, "out2", "entry.txt");

    const stdout1 = execFileSync("node", ["main.ts", out1], { encoding: "utf8" });
    const stdout2 = execFileSync("node", ["main.ts", out2], { encoding: "utf8" });
    assert.equal(stdout1, "", "Program should produce no noisy stdout");
    assert.equal(stdout2, "", "Program should produce no noisy stdout");

    const buf1 = readFileSync(out1);
    const buf2 = readFileSync(out2);
    assert.ok(buf1.equals(buf2), "Outputs across two runs must be byte-identical");

    const text = buf1.toString("utf8");
    const codePoints = countCodePoints(text);
    const bytes = buf1.byteLength;

    assert.ok(codePoints >= 1 && codePoints <= 1000, `Code points ${codePoints} must be in 1..1000`);
    assert.ok(text.trim().length > 0, "Output must not be only whitespace");
    assert.equal(text, text.trim(), "Output should have no leading/trailing whitespace");

    const mode = statSync(out1).mode & 0o777;
    assert.equal(mode, 0o644, `File mode must be 0644, got ${mode.toString(8)}`);

    const lower = text.toLowerCase();
    for (const word of BANNED_AI_WORDS) {
      assert.ok(!lower.includes(word), `Contains AI buzzword: ${word}`);
    }
    for (const pattern of BANNED_AI_PATTERNS) {
      assert.ok(!pattern.test(text), `Matches banned AI pattern: ${pattern}`);
    }

    console.log(
      JSON.stringify(
        {
          ok: true,
          codePoints,
          bytes,
          words: text.trim().split(/\s+/).length,
          mode: "0" + mode.toString(8),
          deterministic: true,
        },
        null,
        2,
      ),
    );
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

runChecks();
