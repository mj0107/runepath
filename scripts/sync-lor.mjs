import { existsSync, readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { version, download, save, indexDragon, loadDragon } from "./dragon.mjs";

const sharp = createRequire(import.meta.resolve("next"))("sharp");

const offline = process.argv.includes("--offline");
const refresh = process.argv.includes("--refresh");
if (refresh && offline) throw Error("Choose --offline or --refresh");
const data = loadDragon({ offline, refresh });
const { byId, byName } = indexDragon(data);
const read = (file) => readFileSync(file, "utf8");
const json = (file) => JSON.parse(read(file));
const output = (path, value) => {
  const body = JSON.stringify(value, null, 2) + "\n";
  if (!existsSync(path) || read(path) !== body) save(path, body);
};
const root = "content/glossary";
const used = new Map();
const guides = [];
const ignore = new Set(
  "보석 나가 공격 사용 녹서스 지원 집중 등장 최강 체력 공격력 비용 능력 레벨".split(
    " ",
  ),
);

function collect(folder) {
  const config = existsSync(folder + "/dragon.json")
    ? json(folder + "/dragon.json")
    : {};
  let text = readdirSync(folder)
    .filter((f) => f.endsWith(".ts"))
    .map((f) => read(folder + "/" + f))
    .join("\n")
    .replace(/^\s*\/\/.*$/gm, "");
  const ids = [...text.matchAll(/\b[RPI]\d{4}\b/g)]
    .map((m) => m[0])
    .concat(config.include ?? []);
  for (const id of ids) {
    const entry = byId.get(id);
    if (!entry) throw Error("Unknown ID " + id);
    used.set(id, entry);
    if (entry.kind !== "keyword") text += "\n" + entry.description;
  }
  const cards = {};
  const choices = new Map();
  for (const [name, rows] of byName) {
    if (
      !text.includes(name) ||
      name.length < 2 ||
      ignore.has(name) ||
      config.exclude?.includes(name)
    )
      continue;
    const candidates = rows.filter(
      (r) => r.kind !== "power" && !(config.explicitCards && r.kind === "card"),
    );
    const entry =
      candidates.find((r) => r.kind === "item" || r.kind === "relic") ??
      candidates.find((r) => r.collectible) ??
      candidates[0];
    if (entry) choices.set(name, entry);
  }
  for (const id of ids) {
    const entry = byId.get(id);
    if (!entry) throw Error("Unknown ID " + id);
    choices.set(entry.name, entry);
  }
  // 한글 조사는 이름 뒤에 붙으므로 왼쪽 경계만 검사하고 긴 이름을 우선한다.
  const names = [...choices.keys()].sort((a, b) => b.length - a.length);
  const pattern = new RegExp(
    "(?<![가-힣a-zA-Z0-9])(?:" +
      names.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") +
      ")",
    "gu",
  );
  const matches = new Set(text.match(pattern) ?? []);
  for (const id of ids) matches.add(byId.get(id).name);
  for (const name of matches) {
    const entry = choices.get(name);
    if (!entry) continue;
    used.set(entry.id, entry);
    if (entry.kind === "card")
      cards[name] = { id: entry.id, description: entry.description };
  }
  const preview = config.preview?.map((id) => {
    const card = byId.get(id);
    if (card?.kind !== "card") throw Error("Unknown card " + id);
    used.set(id, card);
    return { id, alt: card.alt, label: config.labels?.[id] };
  });
  guides.push({ folder, cards, preview });
}

for (const folder of readdirSync("content/guides", { withFileTypes: true })) {
  if (folder.isDirectory()) collect("content/guides/" + folder.name);
}
for (const file of readdirSync("content/adventures")) {
  if (!file.endsWith(".json")) continue;
  const adventure = json("content/adventures/" + file);
  for (const id of [...adventure.rules, ...adventure.bossPowers, ...adventure.recommended]) {
    const power = byId.get(id);
    if (power?.kind !== "power") throw Error("Unknown adventure power " + id);
    used.set(id, power);
  }
}
const generated = { items: {}, relics: {}, powers: {}, keywords: {} };
const sources = {};
const manifest = "public/lor/dragon-sources.json";
const previous = existsSync(manifest) ? json(manifest).sources : {};
for (const row of [...used.values()].sort((a, b) => a.id.localeCompare(b.id))) {
  const { kind, id, name, src, description, rarity } = row;
  if (kind === "keyword") {
    if (description && !generated.keywords[name])
      generated.keywords[name] = description;
    continue;
  }
  if (!/^[A-Za-z0-9]+$/.test(id) || !src) throw Error("Invalid asset " + id);
  const path =
    kind === "relic"
      ? `public/lor/relics/160/${id}.webp`
      : `public/lor/${kind}s/${id}.webp`;
  sources[path] = src;
  const prevSrc =
    previous[path] ??
    previous[`public/lor/${kind}s/${id}.png`] ??
    previous[`public/lor/${kind}s/${id}.webp`];
  if (!existsSync(path) || refresh || (prevSrc && prevSrc !== src)) {
    const cached = ".cache/lor/" + src.split("dd.b.pvp.net/")[1];
    const available = existsSync(cached) && !refresh;
    if (offline && !available) throw Error("Missing " + path);
    const raw = available ? readFileSync(cached) : download(src);
    if (raw.toString("hex", 0, 8) !== "89504e470d0a1a0a") throw Error(src);
    const image =
      kind === "power"
        ? await sharp(raw)
            .resize(512, 512, { fit: "contain", background: "transparent" })
            .webp({ quality: 85 })
            .toBuffer()
        : kind === "item" || kind === "relic"
          ? await sharp(raw)
              .resize(160, 160, { fit: "contain", background: "transparent" })
              .webp({ quality: 85 })
              .toBuffer()
          : await sharp(raw)
              .resize({ width: 512, withoutEnlargement: true })
              .webp({ quality: 85 })
              .toBuffer();
    save(path, image);
  }
  if (kind === "item" || kind === "relic" || kind === "power") {
    const entry = {
      name,
      effect: description,
    };
    if (kind === "relic" || kind === "power") entry.rarity = rarity;
    generated[kind + "s"][id] = entry;
  }
}
for (const { folder, cards, preview } of guides) {
  output(folder + "/cards.json", cards);
  if (preview) output(folder + "/preview.generated.json", preview);
}
for (const [key, value] of Object.entries(generated))
  output(root + "/" + key + ".generated.json", value);
output(manifest, { version, sources });
console.log(
  version,
  data.cards.length,
  "cards,",
  data.relics.length,
  "relics,",
  data.items.length,
  "items,",
  data.powers.length,
  "powers,",
  guides.length,
  "guides,",
  used.size,
  "matches",
);
