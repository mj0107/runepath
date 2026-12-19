import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { save } from "./dragon.mjs";

// Next.js에 설치된 sharp를 재사용하며, 페이지 요청 시에는 변환하지 않는다.
const sharp = createRequire(import.meta.resolve("next"))("sharp");
const champions = JSON.parse(readFileSync("app/champions.json", "utf8"));
const root = "public/lor/champions";
let updated = 0;

for (const { id, focus } of champions) {
  if (!/^[A-Za-z0-9]+$/.test(id)) throw Error("Invalid champion " + id);
  const original = readFileSync(`${root}/${id}.webp`);
  // 5:4 카드에서 object-cover와 object-position이 보여 주는 영역만 저장한다.
  const { width: fullWidth, height } = await sharp(original).metadata();
  const cardWidth = Math.round((height * 5) / 4);
  const left = Math.round(((fullWidth - cardWidth) * focus) / 100);
  for (const width of [240, 400, 384, 640]) {
    const file = `${root}/${width}/${id}.webp`;
    const image = sharp(original);
    if (width === 240 || width === 400) {
      image.extract({ left, top: 0, width: cardWidth, height });
    }
    const thumbnail = await image
      .resize({ width })
      .webp({ quality: 80, effort: 6 })
      .toBuffer();
    if (existsSync(file) && readFileSync(file).equals(thumbnail)) continue;
    save(file, thumbnail);
    updated++;
  }
}

console.log(champions.length, "champions,", updated, "thumbnails updated");
