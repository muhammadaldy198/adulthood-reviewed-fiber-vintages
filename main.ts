import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
// The gate reads exactly this one line: a star review whose last word is the punchline.

const review =
  "Two stars: cake for dinner felt like freedom once; now I compare fiber content like wine vintages.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
chmodSync("/output/entry.txt", 0o644);
