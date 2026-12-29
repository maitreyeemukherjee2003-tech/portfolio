// Fails when a spacing or sizing class falls off the 8-point grid.
import { globSync, readFileSync } from "node:fs";

const PROPS =
  "p|px|py|pt|pr|pb|pl|m|mx|my|mt|mr|mb|ml|gap|gap-x|gap-y|space-x|space-y|size|w|h|min-w|min-h|max-w|max-h|inset|top|right|bottom|left";
const steps = new RegExp(`(?<![\\w-])-?(?:${PROPS})-(\\d+(?:\\.\\d+)?)(?![\\w/.])`, "g");
const pixels = new RegExp(`(?<![\\w-])-?(?:${PROPS})-\\[(\\d+(?:\\.\\d+)?)px\\]`, "g");

const problems = [];
for (const file of globSync("src/**/*.tsx")) {
  readFileSync(file, "utf8").split("\n").forEach((line, index) => {
    const offGrid = [
      ...[...line.matchAll(steps)].filter((match) => (Number(match[1]) * 4) % 8 !== 0),
      ...[...line.matchAll(pixels)].filter((match) => Number(match[1]) % 8 !== 0),
    ];
    for (const match of offGrid) problems.push(`${file}:${index + 1}  ${match[0]}`);
  });
}

if (problems.length > 0) {
  console.error(`Not on the 8-point grid:\n${problems.join("\n")}`);
  process.exit(1);
}
console.log("All spacing is on the 8-point grid.");
