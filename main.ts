import { readFileSync } from "node:fs";

// Read the whole input file as UTF-8 text.
const text = readFileSync(process.argv[2], "utf8");
if (text.length) {
  const lines = text.split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  process.stdout.write(lines.reverse().join("\n") + "\n");
}
