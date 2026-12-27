import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entryLine =
  "Past me set it after two espressos and left the hint 'you know the one'; present me, locked out in pyjamas, does not.";

// Self-check before anything lands on disk: the bounty only accepts a
// single line, so refuse to write if this ever drifts out of shape.
if (
  entryLine.length < 1 ||
  entryLine.length > 140 ||
  entryLine.includes("\n") ||
  entryLine.includes("\r")
) {
  throw new Error(
    `Hold on — that excuse is ${entryLine.length} chars and must stay one line of 1-140; fix it before shipping.`,
  );
}

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entryLine, "utf8");
console.log(`Wrote ${entryLine.length} characters to ${outputPath}`);
