// Your Cat's One-Line Review of Your Life Choices
// A single line, written in the cat's own voice, judging the human.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const CAT_REVIEW =
  "You skipped dinner with your friends to finish a spreadsheet, then spent the overtime pay on my salmon. I napped on the warm laptop. Excellent priorities. Terrible life.";

function writeReview(line: string): void {
  const trimmed = line.trim();
  if (trimmed.length < 1 || trimmed.length > 199) {
    throw new Error(
      `Review must be 1-199 characters, got ${trimmed.length}.`,
    );
  }
  const outputDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), trimmed + "\n", "utf8");
  console.log(`Wrote entry.txt (${trimmed.length} chars).`);
}

writeReview(CAT_REVIEW);
