// Fridge Raid Breakfast entry builder.
// Writes one recipe text to /output/entry.txt (UTF-8, 1-1000 chars).
//
// Candidate brainstorm (judge criteria in order: 1 quick high-protein
// student-fridge breakfast, 2 tasty, 3 practical one pan, 4 cookable
// with amounts + numbered steps + honest protein, 5 catchy honest name):
//
// 1. Plain scrambled eggs on toast. REJECT: cliche first answer, high
//    duplicate risk; 2 eggs + bread is only ~16g protein, weak on
//    criterion 1 and bland on criterion 2.
// 2. Savoury oat porridge with egg and frozen veg (congee style).
//    REJECT: protein fine (~20g) but porridge texture is divisive and
//    simmering oats pushes past a tired student's patience; weaker
//    on criteria 2 and 3.
// 3. Overnight yogurt oats. REJECT: needs soaking the night before,
//    so it is not a 10-minute cook tomorrow morning; fails the
//    literal reading of criterion 1.
// 4. Shakshuka-style eggs in spiced tomato. REJECT: tasty, but a
//    tomato sauce needs reducing, risky over 10 minutes, and canned
//    tomato is less basic than the listed fridge items; weaker on 3.
// 5. Sweet oat pancakes with yogurt on top. REJECT: good protein
//    (~24g) but flipping pancakes is a failure point before class;
//    weaker on criterion 3.
// 6. One-pan veggie egg fried oats (fried-rice style). REJECT:
//    distinct, but fried-oat texture sounds odd and may read as
//    not tasty to the judge; weaker on criterion 2.
// 7. Crispy spinach and egg melt on toast. CHOSEN: 2 eggs (12g) +
//    cheese 30g (7g) + bread (4g) = about 23g protein, all basic
//    fridge items, one pan in about 8 minutes, crispy bread with
//    soft egg and melted cheese is a texture worth waking for, and
//    the spinach-chili twist keeps it clear of the plain
//    eggs-on-toast duplicate zone.

import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Crispy Spinach & Egg Melt

Serves 1. Ready in 8 minutes, one pan.

Ingredients:
1 thick slice bread
2 eggs
60g frozen spinach (1 handful)
30g sliced or grated cheese
1 tsp butter or oil
Pinch of salt, black pepper and chili flakes

Steps:
1. Heat a pan on medium. Add the frozen spinach and cook 2 minutes, stirring, until thawed and dry. Season with salt and pepper.
2. Push spinach to one side. Add butter, beat the 2 eggs with a pinch of salt, pour in and stir gently for 1 minute until just set but still soft. Mix spinach through the eggs.
3. Lay the bread in the pan beside the eggs and toast 1 minute per side until golden. Pile the spinach eggs onto the bread.
4. Top with cheese, cover with a lid for 30 seconds until the cheese melts. Sprinkle chili flakes.
5. Slide onto a plate and eat hot.

Protein: about 23g per serving (2 eggs 12g + cheese 7g + bread 4g).
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
