import { createRequire } from "node:module";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { loadDragon, indexDragon, save, version, download } from "./dragon.mjs";
const offline = process.argv.includes("--offline");
const refresh = process.argv.includes("--refresh");
if (offline && refresh) throw Error("Choose --offline or --refresh");
const { byId } = indexDragon(loadDragon({ locale: "en_us", offline, refresh }));
const read = (file) => JSON.parse(readFileSync(file, "utf8"));
const write = (name, obj) =>
  save(
    "content/glossary/en/" + name + ".json",
    JSON.stringify(obj, null, 2) + "\n",
  );
for (const kind of ["powers", "items", "relics"]) {
  const entries = {};
  for (const id of Object.keys(
    read("content/glossary/" + kind + ".generated.json"),
  )) {
    const row = byId.get(id);
    if (!row) throw Error(id);
    entries[id] = {
      name: row.name,
      effect: row.description,
      rarity: row.rarity,
    };
  }
  write(kind, entries);
}
const names = {};
for (const { id } of read("app/champions.json")) {
  if (!byId.has(id)) throw Error(id);
  // 데려가는 자의 레벨 업 카드에 영혼의 꽃 킨드레드의 이름이 나온다.
  const nameId = id === "98SB044" ? "98SB044T1" : id;
  names[id] = byId.get(nameId).name;
}
write("champions", names);
const commonCardIds = [
  "02BW020",
  "01PZ022",
  "03PZ003T11",
  "98BW003",
  "01DE044",
  "01SI021",
  "05PZ008",
  "98PZ013",
  "06BW006T3",
  "06NX012T1",
  "02BW028T1",
  "03NX018",
  "09FR014T1",
  "03MT043",
];
const ignoredKeywords = new Set([
  "Attack",
  "Behold",
  "Buffed",
  "Cost",
  "Foe",
  "Health",
  "Missing Translation",
  "Play",
  "Power",
  "Slow",
  "Story: Focus",
  "Story: Slow",
  "Strongest",
  "Support",
  "Weakest",
]);
const cards = {};
const previews = {};
for (const id of commonCardIds) {
  const row = byId.get(id);
  if (!row) throw Error(id);
  cards[id] = { name: row.name, effect: row.description };
}
for (const folder of readdirSync("content/guides", {
  withFileTypes: true,
}).filter((f) => f.isDirectory())) {
  for (const { id } of Object.values(
    read("content/guides/" + folder.name + "/cards.json"),
  )) {
    const row = byId.get(id);
    if (row?.kind === "card")
      cards[id] = { name: row.name, effect: row.description };
  }

  for (const { id } of read(
    "content/guides/" + folder.name + "/preview.generated.json",
  )) {
    const row = byId.get(id);
    if (!row) throw Error(id);
    previews[id] = row.alt;
  }
}
write("previews", previews);
write("cards", cards);
const keywords = {};
for (const row of byId.values())
  if (
    row.kind === "keyword" &&
    row.description &&
    !ignoredKeywords.has(row.name)
  )
    keywords[row.name] = row.description;
write("keywords", keywords);
const sharp = createRequire(import.meta.resolve("next"))("sharp");
for (const id of new Set([...Object.keys(cards), ...Object.keys(previews)])) {
  const path = "public/lor/cards/en/" + id + ".webp";
  if (existsSync(path) && !refresh) continue;
  const cache = ".cache/lor/" + version + "/en-cards/" + id + ".png";
  if (!existsSync(cache) || refresh) {
    if (offline) throw Error("Missing " + cache);
    save(cache, download(byId.get(id).src));
  }
  save(
    path,
    await sharp(readFileSync(cache))
      .resize({ width: 512, withoutEnlargement: true })
      .webp({ quality: 85 })
      .toBuffer(),
  );
}
