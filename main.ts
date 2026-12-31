import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function fieldCount(line: string): number {
  let fields = 1;
  let quoted = false;
  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    if (character === '"') {
      if (quoted && line[index + 1] === '"') {
        index += 1;
      } else {
        quoted = !quoted;
      }
    } else if (character === "," && !quoted) {
      fields += 1;
    }
  }
  return fields;
}

for (const name of readdirSync(inputDir)) {
  if (!name.endsWith(".in")) continue;
  const text = readFileSync(inputDir + "/" + name, "utf8");
  const lines = text.split("\n");
  if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
  const counts = lines.map((line) => fieldCount(line).toString());
  writeFileSync(
    outputDir + "/" + name.replace(/\.in$/, ".out"),
    counts.join("\n") + "\n",
  );
}
