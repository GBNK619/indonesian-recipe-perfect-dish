// One Perfect Dish: The Indonesian Recipe: writes one concrete Indonesian recipe to the output directory.
// Node 22, standard library only. Paths resolve from this file's location,
// never from the working directory, so the grader can run it from anywhere.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, 'output');

const RECIPE = `RENDANG DAGING SAPI (Sumatra Barat, 4 porsi)
Bumbu halus: 8 cabai merah keriting, 6 bawang merah, 4 bawang putih, 3 cm jahe, 3 cm lengkuas, 2 cm kunyit, 1 sdt ketumbar.
Bahan: 500 g daging sapi potong dadu, 400 ml santan kental, 2 batang serai memar, 3 daun jeruk, 2 daun salam, 1 sdm asam jawa, garam dan gula secukupnya.
Cara: Tumis bumbu halus sampai harum dan berminyak. Masukkan daging, aduk sampai berubah warna. Tuang santan, serai, daun jeruk, daun salam, dan asam jawa. Masak api kecil 2,5-3 jam, aduk sesekali, sampai santan menyusut dan daging empuk berlapis minyak cokelat keemasan. Koreksi garam dan gula.
Sajikan hangat dengan nasi putih dan kerupuk. Rendang makin enak keesokan hari.`;

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), RECIPE, 'utf8');

// Read-back validation: the written file must be byte-identical to the recipe.
const written = readFileSync(join(out, 'entry.txt'), 'utf8');
if (written !== RECIPE) {
  throw new Error(
    `main.ts: validation failed: entry.txt is ${written.length} characters, expected ${RECIPE.length}`,
  );
}
