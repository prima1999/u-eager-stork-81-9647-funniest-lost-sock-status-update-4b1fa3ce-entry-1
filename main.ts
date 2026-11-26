// Lost-sock status update: one small domestic voice, one clear premise,
// and a punchline that lands in the very last words.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Day 12 under the bed. I found my twin's obituary in the lint trap. " +
  "All it says is: \"He was delicious.\"";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
