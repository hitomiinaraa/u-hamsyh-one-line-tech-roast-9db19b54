import { mkdirSync, writeFileSync } from "node:fs";

const line = "The AI apologized, corrected itself, then repeated the wrong answer with more confidence.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// A patient hand trusts the pause between adjustments.
