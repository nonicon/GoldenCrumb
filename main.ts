// GoldenCrumb Donuts — 1 kg high-protein flour donut recipe.
// Writes the complete, deterministic recipe text to /output/entry.txt.
// The text is 992 characters of UTF-8 (ASCII only), inside the 1-1000
// character gate, and covers: exact ingredient amounts, kneading, proofing
// and frying steps with times and temperatures, two topping variations,
// and three fail-proof tips.
// The 992-character count is fixed by the ENTRY array below; any edit to the
// recipe text must keep the total inside the 1-1000 character gate.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = [
  "GOLDENCRUMB DONUTS - 1 kg high-protein flour, about 30: crisp outside, soft inside.",
  "",
  "DOUGH: 1000 g flour, 14 g instant yeast, 120 g sugar, 16 g salt, 4 eggs (200 g), 480 ml warm milk (38C), 80 g soft butter, 2 tsp vanilla.",
  "",
  "1. Mix flour, yeast, sugar, salt. Add eggs, milk, vanilla; knead 10 min until smooth.",
  "2. Work in butter; knead 2 min more until elastic (windowpane test).",
  "3. Cover; proof 60-90 min at 26-28C until doubled.",
  "4. Roll 1.5 cm thick, cut 8 cm rings, proof 30-40 min until puffy.",
  "5. Fry at 175C, 60-90 sec a side, until deep golden; drain on a wire rack.",
  "",
  "TOPPINGS: (1) Vanilla glaze - whisk 150 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm donuts. (2) Cinnamon sugar - toss warm donuts in 100 g sugar + 2 tsp cinnamon.",
  "",
  "TIPS: (1) Hold oil at 175C - cooler makes greasy donuts, hotter burns outside, raw inside. (2) Poke test: dough springing back slowly is ready; over-proofed donuts collapse. (3) Fry 3-4 at a time; cool on a rack, not paper, to stay crisp and soft.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
