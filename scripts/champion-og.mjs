import { mkdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";

// 기존 썸네일 스크립트와 같은 sharp를 사용한다.
process.env.FONTCONFIG_FILE = resolve("scripts/fonts/fonts.conf");
const sharp = createRequire(import.meta.resolve("next"))("sharp");
const champions = JSON.parse(readFileSync("app/champions.json", "utf8"));
const fontfile = resolve("scripts/fonts/IBMPlexSansKR-Bold.ttf");
const english = process.argv.includes("--en");
const names = JSON.parse(
  readFileSync("content/glossary/en/champions.json", "utf8"),
);
const output = english ? "public/og/en" : "public/og/champions";
mkdirSync(output, { recursive: true });

async function label(text, size, color, maxWidth = 520) {
  return sharp({
    text: {
      text: `<span foreground="${color}">${text.replaceAll("&", "&amp;").replaceAll("<", "&lt;")}</span>`,
      font: `IBM Plex Sans KR Bold ${size}`,
      fontfile,
      rgba: true,
    },
  })
    .resize({ width: maxWidth, withoutEnlargement: true })
    .png()
    .toBuffer();
}

const logo = await sharp("public/runepath.svg").resize(60).png().toBuffer();
const brand = await label("RUNEPATH", 36, "#efcb85");
const subtitle = await label(
  english ? "The Path of Champions" : "챔피언의 길 공략",
  40,
  "#f2d599",
);
const frame =
  Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <linearGradient id="shade">
    <stop offset=".34" stop-color="#081222"/>
    <stop offset=".48" stop-color="#081222" stop-opacity=".88"/>
    <stop offset=".68" stop-color="#081222" stop-opacity="0"/>
  </linearGradient>
  <rect width="1200" height="630" fill="url(#shade)"/>
  <rect x="20" y="20" width="1160" height="590" fill="none" stroke="#d6af6f"/>
  <path d="M80 374H460" stroke="#ba9354" stroke-width="2"/>
</svg>`);

if (english) champions.push({ ...champions[0], index: true });
for (const { id, name, focus, index } of champions) {
  const art = sharp(`public/lor/champions/${id}.webp`);
  const { width, height } = await art.metadata();
  // 챔피언 목록과 같은 5:4 구도와 초점을 유지한다.
  const crop = Math.round(height * 1.25);
  const left = Math.round(((width - crop) * focus) / 100);
  const title = await label(
    index ? "Guides" : english ? names[id] : name,
    100,
    "#fff4d7",
  );
  const { height: titleHeight } = await sharp(title).metadata();
  await art
    .extract({ left, top: 0, width: crop, height })
    .resize(788, 630)
    .extend({ left: 412, background: "#081222" })
    .composite([
      { input: frame },
      { input: logo, left: 72, top: 90 },
      { input: brand, left: 145, top: 107 },
      { input: title, left: 78, top: 280 - Math.round(titleHeight / 2) },
      { input: subtitle, left: 80, top: 418 },
    ])
    .jpeg({ quality: 90 })
    .toFile(`${output}/${index ? "index" : id}.jpg`);
}
