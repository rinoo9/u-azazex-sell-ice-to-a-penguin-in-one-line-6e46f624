// Sell Ice to a Penguin in One Line — entry program.
// Writes a single pitch line (at most 199 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your iceberg is free, generic, and frankly embarrassing — upgrade to small-batch, hand-chipped glacier ice, the only cubes on the continent with a waiting list and a certificate of chill.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
