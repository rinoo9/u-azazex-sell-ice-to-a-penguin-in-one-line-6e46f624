// Sell Ice to a Penguin in One Line — entry program.
// Writes a single pitch line (at most 199 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Every penguin on this continent chews the same free iceberg — be the first with small-batch, hand-chipped glacier ice, the only cubes with a waiting list, a certificate of chill, and a crunch.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
