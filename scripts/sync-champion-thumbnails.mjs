import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { save } from "./dragon.mjs";

// Next.js에 설치된 sharp를 재사용하며, 페이지 요청 시에는 변환하지 않는다.
const sharp = createRequire(import.meta.resolve("next"))("sharp");
const champions = JSON.parse(readFileSync("app/champions.json", "utf8"));
const root = "public/lor/champions";
let updated = 0;

for (const { id } of champions) {
  if (!/^[A-Za-z0-9]+$/.test(id)) throw Error("Invalid champion " + id);
  const original = readFileSync(`${root}/${id}.webp`);
  for (const width of [384, 640]) {
    const file = `${root}/${width}/${id}.webp`;
    const thumbnail = await sharp(original)
      .resize({ width })
      .webp({ quality: 80, effort: 6 })
      .toBuffer();
    if (existsSync(file) && readFileSync(file).equals(thumbnail)) continue;
    save(file, thumbnail);
    updated++;
  }
}

console.log(champions.length, "champions,", updated, "thumbnails updated");
