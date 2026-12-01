import { mkdirSync, writeFileSync } from "node:fs";

const line = "The build is red because my last commit was 98% confident and the other 2% was a typo — the logs have now unionized and refuse to scroll past midnight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`chars: ${line.length}`);
