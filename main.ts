import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  'refactor(api): removed the "temporary" 2019 workaround, its six callers, and the comment begging me not to; the silence now compiles beautifully.';

if (
  LINE.length < 1 ||
  LINE.length > 160 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(`entry must be 1-160 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
