import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "Your Honor, I offered only memory-foam asylum at 6:40; he renewed his stay six times, each time slapping snooze and whispering, 'Five more minutes.'";
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, text + "\n");
chmodSync(file, 0o644);
console.log(text);
