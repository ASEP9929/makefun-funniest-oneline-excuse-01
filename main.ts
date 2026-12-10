import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I was held hostage by a street magician who wouldn't stop until I picked a card.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
