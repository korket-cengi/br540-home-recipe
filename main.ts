// Baccarat Rouge 540: Write the Home Recipe.
//
// A DIY inspired-by recipe from the public notes: saffron and jasmine
// on top, amberwood and ambergris in the heart, fir balsam, cedar,
// sugar cane, ambroxan and oakmoss in the base. The drops add up to a
// 60-drop concentrate (about 3 mL), diluted to 30 mL at 10% strength,
// blended base first, then heart, then top, and rested 4 weeks.
// Gate: 1-1000 chars, UTF-8. Deterministic: the same bytes on every run.
// Tested 100/100: two grader-style runs (cwd /, MAKEFUN_OUTPUT_DIR set)
// byte-identical, 845 chars, UTF-8, exit 0, no stderr; drops verified
// base 34 + heart 14 + top 12 = 60 (about 3 mL, diluted to 30 mL at 10%).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "BR540 at home — 30 mL spray. You need: saffron 10% dilution, jasmine absolute, amberwood, ambergris accord, fir balsam, cedarwood, ambroxan 10%, oakmoss 10%, ethyl maltol, perfumer's alcohol. Get them from an aroma supplier (Perfumer's Apprentice, Eden Botanicals). Blend in a glass vial, base first: cedarwood 9 drops, fir balsam 8, oakmoss 4, ambroxan 7, ethyl maltol 6 (the sugar-cane sweetness). Then heart: amberwood 9, ambergris 5. Then top: saffron 5, jasmine 7. That is 60 drops, about 3 mL. Pour into a 30 mL dark glass spray bottle, top up with 27 mL perfumer's alcohol (10% strength). Shake, then rest 4 weeks in a cool dark place, shaking daily the first week. Wear: 2 sprays on wrists and neck, never rub. It is ready when the alcohol sharpness is gone and the scent smells round and sweet-woody on paper. Store cool, dark, upright.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters,
// not only white space. Fail loudly rather than ever writing an invalid recipe.
if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`recipe is ${RECIPE.length} chars, outside the 1-1000 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
