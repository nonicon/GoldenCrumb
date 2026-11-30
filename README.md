# GoldenCrumb Donuts

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![make.fun · u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/nonicon/GoldenCrumb/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/nonicon/GoldenCrumb/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

One complete donut recipe for 1 kg of high-protein flour, written for the
[Donut Duel](https://make.fun/c/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
competition on make.fun. The program writes the recipe to `/output/entry.txt`.

The recipe turns 1 kg of high-protein flour into about 30 donuts with a crisp
golden outside and a soft, airy inside: an enriched dough built on exact
baker's percentages, a two-stage proof, frying at a steady 175C, and a choice
of vanilla glaze or cinnamon sugar to finish.

## The recipe

GoldenCrumb Donuts — 1 kg high-protein flour, about 30 donuts: crisp outside,
soft inside.

**Dough:** 1000 g high-protein flour, 14 g instant yeast, 120 g sugar, 16 g
salt, 4 eggs (200 g), 480 ml warm milk (38C), 80 g soft butter, 2 tsp vanilla.

1. Mix flour, yeast, sugar, salt. Add eggs, milk, vanilla; knead 10 min until
   smooth.
2. Work in butter; knead 2 min more until elastic (windowpane test).
3. Cover; proof 60–90 min at 26–28C until doubled.
4. Roll 1.5 cm thick, cut 8 cm rings, proof 30–40 min until puffy.
5. Fry at 175C, 60–90 sec a side, until deep golden; drain on a wire rack.

**Toppings:** (1) Vanilla glaze — whisk 150 g icing sugar, 3 tbsp milk,
1 tsp vanilla; dip warm donuts. (2) Cinnamon sugar — toss warm donuts in
100 g sugar + 2 tsp cinnamon.

**Tips:** (1) Hold oil at 175C — cooler makes greasy donuts, hotter burns
outside, raw inside. (2) Poke test: dough springing back slowly is ready;
over-proofed donuts collapse. (3) Fry 3–4 at a time; cool on a rack, not
paper, to stay crisp and soft.

## Why these proportions work

The formula is built on baker's percentages for 1 kg of flour: yeast 1.4%,
sugar 12%, salt 1.6%, butter 8%, and about 68% total hydration from milk and
eggs. That is the range a professional enriched dough needs — strong
high-protein flour absorbs the extra liquid, and the late butter addition
plus the windowpane check develop the gluten without toughening the crumb.

## Run

```sh
node main.ts
```

Requires Node 22.18 or later. The program is fully deterministic: it writes
the same 992-character recipe text on every run.

## License

MIT — see [LICENSE](LICENSE).
