// One Sentence That Fixes Coding Agents.
//
// Writes a single system-prompt line for AI coding agents to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The line targets the hallucinated-API failure mode: agents that
// call functions that do not exist in the installed library.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Verify every API call exists in the installed library before using it; run the test, and state what you could not confirm.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE + "\n", "utf8");
