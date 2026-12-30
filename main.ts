import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Reverse lines split on LF only; CR stays inside its line, empty input stays empty.
function reversed(text: string): string {
  if (!text.length) return "";
  const lines = text.split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  return lines.reverse().join("\n") + "\n";
}

const arg = process.argv[2];
if (arg) {
  process.stdout.write(reversed(readFileSync(arg, "utf8")));
} else {
  const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const name = readdirSync(inDir).find((f) => f.endsWith(".in"));
  if (!name) throw new Error("no .in file in input dir");
  mkdirSync(outDir, { recursive: true });
  const text = readFileSync(join(inDir, name), "utf8");
  writeFileSync(join(outDir, name.replace(/\.in$/, ".out")), reversed(text));
}
