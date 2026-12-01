/**
 * Pitch the 1 kg High-Protein Pizza.
 *
 * One short pitch for a 1 kg high-protein pizza: concrete ingredients and
 * amounts that add up to a genuinely high protein count, the eating sold
 * (golden crust, bubbling cheese, crisped chicken), and steps any home cook
 * can follow the first time with shop-bought ingredients and a home oven.
 *
 * Protein maths (all standard shop-bought values): 200g Greek yogurt ~20g,
 * 200g bread flour ~22g, one egg ~6g, 120g tomato passata ~1g, 150g
 * part-skim mozzarella ~33g, 150g chicken breast ~46g — about 128g protein
 * in total. Listed ingredients weigh ~870g; a handful of sliced peppers and
 * onion brings the finished pizza to 1 kg.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One kilo of pizza. 128 grams of protein. No compromise.\n" +
  "\n" +
  "The dough: 200g Greek yogurt kneaded into 200g bread flour and one egg — it rolls out like real dough, because it is. Spread 120g tomato passata, then 150g part-skim mozzarella, then 150g sliced chicken breast, seared first so it stays juicy. Ten minutes in a home oven at 230°C on a preheated tray: the crust turns golden at the edges, the cheese bubbles and pulls, the chicken crisps.\n" +
  "\n" +
  "A whole kilo, four proper slices, over 30g of protein in every slice. Bake it tonight — your gym bag and your taste buds will finally agree on something.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf-8");
console.log(`wrote ${outPath} (${[...ENTRY].length} characters)`);
