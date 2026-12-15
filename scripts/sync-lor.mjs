import { existsSync, readFileSync, readdirSync } from "node:fs";
import { version, download, save, indexDragon, loadDragon } from "./dragon.mjs";

const offline = process.argv.includes("--offline");
const refresh = process.argv.includes("--refresh");
if (refresh && offline) throw Error("Choose --offline or --refresh");
const data = loadDragon({ offline, refresh });
const { byId, byName } = indexDragon(data);
const read = (file) => readFileSync(file, "utf8");
const json = (file) => JSON.parse(read(file));
const output = (path, value) =>
  save(path, JSON.stringify(value, null, 2) + "\n");
const root = "content/glossary";
const keywords = json(root + "/keywords.json");
const overrides = json(root + "/effects.json");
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
  const text = readdirSync(folder)
    .filter((f) => f.endsWith(".ts"))
    .map((f) => read(folder + "/" + f))
    .join("\n");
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
    const candidates = rows.filter((r) => r.kind !== "power");
    const entry =
      candidates.find((r) => r.kind === "item" || r.kind === "relic") ??
      candidates.find((r) => r.collectible) ??
      candidates[0];
    if (entry) choices.set(name, entry);
  }
  for (const id of config.include ?? []) {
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
  for (const id of [...text.matchAll(/\b[RP]\d{4}\b/g)]
    .map((m) => m[0])
    .concat(config.include ?? [])) {
    const entry = byId.get(id);
    if (!entry) throw Error("Unknown ID " + id);
    choices.set(entry.name, entry);
    matches.add(entry.name);
  }
  for (const name of matches) {
    const entry = choices.get(name);
    if (!entry) continue;
    used.set(entry.id, entry);
    if (entry.kind === "card")
      cards[name] = { id: entry.id, description: entry.description };
  }
  guides.push({ folder, cards });
}

for (const folder of readdirSync("content/guides", { withFileTypes: true })) {
  if (folder.isDirectory()) collect("content/guides/" + folder.name);
}
const generated = { items: {}, relics: {}, keywords: {} };
const sources = {};
const manifest = "public/lor/dragon-sources.json";
const previous = existsSync(manifest) ? json(manifest).sources : {};
for (const row of [...used.values()].sort((a, b) => a.id.localeCompare(b.id))) {
  const { kind, id, name, src, description, rarity } = row;
  if (kind === "keyword") {
    if (!keywords[name] && description) generated.keywords[name] = description;
    continue;
  }
  if (!/^[A-Za-z0-9]+$/.test(id) || !src) throw Error("Invalid asset " + id);
  const path = "public/lor/" + kind + "s/" + id + ".png";
  sources[path] = src;
  if (
    !existsSync(path) ||
    refresh ||
    (previous[path] && previous[path] !== src)
  ) {
    if (offline) throw Error("Missing " + path);
    const image = download(src);
    if (image.toString("hex", 0, 8) !== "89504e470d0a1a0a") throw Error(src);
    save(path, image);
  }
  if (kind === "item" || kind === "relic") {
    const entry = { name, effect: overrides[id] ?? description };
    if (kind === "relic") entry.epic = rarity === "Epic";
    generated[kind + "s"][id] = entry;
  }
}
for (const { folder, cards } of guides) output(folder + "/cards.json", cards);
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
