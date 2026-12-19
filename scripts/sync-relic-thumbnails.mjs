import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { save } from "./dragon.mjs";

const sharp = createRequire(import.meta.resolve("next"))("sharp");
const relics = JSON.parse(readFileSync("content/glossary/relics.generated.json", "utf8"));
const root = "public/lor/relics";
let updated = 0;

for (const id of Object.keys(relics)) {
  if (!/^R\d{4}$/.test(id)) throw Error("Invalid relic " + id);
  const file = `${root}/160/${id}.webp`;
  const thumbnail = await sharp(`${root}/${id}.png`)
    .resize(160, 160, { fit: "contain", background: "transparent" })
    .webp({ quality: 85 })
    .toBuffer();
  if (existsSync(file) && readFileSync(file).equals(thumbnail)) continue;
  save(file, thumbnail);
  updated++;
}

console.log(Object.keys(relics).length, "relics,", updated, "thumbnails updated");
