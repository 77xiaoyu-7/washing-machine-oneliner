import * as fs from "node:fs";
import * as path from "node:path";
const entry = "I ate your left sock, kept the right one hostage, and I'm spinning at 1,200 RPM to decide the ransom.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
