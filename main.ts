// One Perfect Dish: The Indonesian Recipe Bounty — entry program (Node 22, standard library only).
// Writes one concrete Indonesian recipe to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Dish: Rawon from Surabaya — chosen because the field is flooded with rendang and ayam woku,
// while rawon's inky keluak broth is unmistakable, authentic, and cookable in about an hour.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const RECIPE = [
  "RAWON — Surabaya's black beef soup (4 bowls).",
  'Beef 500 g brisket, cubed. Spice paste: 4 keluak nuts (soaked overnight, flesh only), 6 shallots, 3 garlic cloves, 2 cm turmeric, 2 cm galangal, 3 candlenuts, 1 tsp coriander, 1/2 tsp cumin.',
  'Simmer beef in 1.5 L water 40 min; skim. Fry paste in 2 tbsp oil 5 min until dark and fragrant.',
  'Stir paste into broth with 2 bay leaves, 1 lemongrass stalk, 1 tbsp tamarind water, salt and palm sugar to taste.',
  'Simmer 25 min until the beef is spoon-tender and the broth turns inky black.',
  'Ladle over steamed rice with bean sprouts, a salted egg, fried shallots, lime and sambal. Earthy, smoky, deeply savoury — the broth stains the spoon and the beef falls apart.',
].join(' ');

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), RECIPE, 'utf8');
console.log(`wrote entry.txt (${RECIPE.length} chars)`);
