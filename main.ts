import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Inspired-by kitchen perfumery using only the public Good Girl notes:
// almond, coffee, tuberose, jasmine sambac, tonka bean, cacao, vanilla.
// Grams per ingredient, beginner steps, curing time, patch-test safety.
// Whole recipe must stay within 1000 characters.
const recipe = [
  "Good Girl, inspired (10 g batch): almond oil 2.0 g, coffee absolute 0.8 g,",
  "tuberose absolute 1.2 g, jasmine sambac absolute 1.0 g, tonka bean",
  "absolute 1.5 g, cacao absolute 1.0 g, vanilla absolute 1.5 g,",
  "perfumer's alcohol 1.0 g.",
  "Steps: warm the absolutes in a glass vial in lukewarm water until",
  "pourable; add almond oil first, then coffee and cacao, then the",
  "florals, tonka and vanilla last; top with alcohol, cap and shake",
  "gently for one minute. Macerate in a cool dark cupboard, shaking",
  "daily; cure 14 days, then rest 3 more days before wearing.",
  "Safety: patch-test one drop on the inner elbow and wait 24 hours;",
  "skip if it itches or reddens, keep off broken skin and away from",
  "children, and never ingest.",
].join(" ");

if (recipe.length > 1000) throw new Error(`over 1000: ${recipe.length}`);
for (const note of ["almond", "coffee", "tuberose", "jasmine sambac",
                    "tonka bean", "cacao", "vanilla"]) {
  if (!recipe.toLowerCase().includes(note)) throw new Error(`missing ${note}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe + "\n", "utf8");
console.log(recipe);
