// Show Both Outputs — entry for make.fun "One Sentence That Fixes Coding Agents"
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Never claim done: run the failing test before and after your change, paste both outputs, and if you cannot run it, say exactly that instead of guessing.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", { encoding: "utf8", mode: 0o644 });
