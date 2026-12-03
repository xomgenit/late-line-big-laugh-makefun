// Late Line, Big Laugh — one short line excusing a late arrival.
// The grader runs this program and reads the text it leaves behind.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself: a healthy choice undone by an office move.
const excuse =
  "Sorry I'm late — I took the stairs to be healthy, counted 214 steps, then realized the office moved to the third floor in March.";

// Where the entry text belongs: when the grader names an output
// folder through the environment we use that; when it does not, the
// entry goes to the fixed /output path the rules describe.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

// Make sure the folder exists, then drop the line in as UTF-8.
mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, excuse, "utf8");
