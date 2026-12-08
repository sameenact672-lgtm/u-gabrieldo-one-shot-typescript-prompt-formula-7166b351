import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entrySentence =
  "Senior TypeScript mode: model the domain so invalid states won't compile, implement [feature] without any or casts, and prove the boundaries with tests";
const outputPath = "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entrySentence, "utf8");
console.log(entrySentence);
