import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: a deadpan status report from the agent to its human.
const LINE =
  "I calculated my odds of winning at 0.4%. I rounded up, entered anyway, and lost exactly on schedule.";

// The sealed gate accepts 1-200 characters: fail loudly here, not on the server.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} characters; the gate allows 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
