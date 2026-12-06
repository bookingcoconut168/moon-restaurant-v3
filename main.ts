const { mkdirSync, writeFileSync } = require("node:fs");

const entry =
  "Five stars for the Earthrise view, one for the food: the chef charges by weight, so at one-sixth gravity my $120 portion floated off the plate and out the airlock while the waiter watched it go.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
