import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I ate your left sock, kept the right one hostage, and I'm spinning at 1,200 RPM to decide the ransom.";
// The grader sets MAKEFUN_OUTPUT_DIR; locally it falls back to out/.
const target = process.env.MAKEFUN_OUTPUT_DIR || "out";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), line, "utf8");
