import { execFileSync } from "node:child_process";
import {
  existsSync,
  readFileSync,
  mkdirSync,
  writeFileSync,
  renameSync,
} from "node:fs";
import { dirname } from "node:path";

export const version = "7_12_0";
const base = "https://dd.b.pvp.net/" + version + "/";
const sets = [
  ..."1 2 3 4 5 6 6cde 7 7b 8 9".split(" ").map((n) => "set" + n),
  "tpoc",
];
const files = Object.fromEntries(
  [...sets, "globals", "items", "powers", "relics"].map((key) => {
    const bundle =
      key === "globals" ? "core" : sets.includes(key) ? key : "adventure";
    return [key, bundle + "/ko_kr/data/" + key + "-ko_kr.json"];
  }),
);

export function loadDragon({
  refresh = false,
  offline = false,
  locale = "ko_kr",
} = {}) {
  const data = {};
  for (const [key, template] of Object.entries(files)) {
    const path = template.replaceAll("ko_kr", locale);
    const file = ".cache/lor/" + version + "/" + path;
    if (refresh || !existsSync(file)) {
      if (offline) throw Error("Missing " + file);
      const body = download(base + path);
      const rows = JSON.parse(body);
      if (
        !(key === "globals"
          ? rows.keywords?.length
          : Array.isArray(rows) && rows.length)
      )
        throw Error("Invalid " + path);
      save(file, body);
    }
    data[key] = JSON.parse(readFileSync(file, "utf8"));
  }
  return { ...data, locale, cards: sets.flatMap((key) => data[key]) };
}

export function save(file, body) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file + ".tmp", body);
  renameSync(file + ".tmp", file);
}
export function download(url) {
  if (!url.startsWith(base)) throw Error("Unexpected source " + url);
  return execFileSync(
    "curl",
    ["-fsS", "--retry", "2", "--max-time", "60", url],
    { maxBuffer: 32 * 1024 * 1024 },
  );
}

function plain(text = "") {
  return text
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function indexDragon(data) {
  const english = data.locale === "en_us";
  const byId = new Map(),
    byName = new Map();
  function add(row, kind, id) {
    const name = plain(row.name);
    if (!name || !id) return;
    const src = (
      row.assetAbsolutePath ?? row.assets?.[0]?.gameAbsolutePath
    )?.replace(/^http:/, "https:");
    const entry = {
      kind,
      id,
      name,
      src,
      description:
        kind !== "card"
          ? (row.description || row.descriptionRaw || "")
              .replace(/<br\s*\/?>/gi, "\n")
              .replace(/<[^>]+>/g, "")
              .replace(/\r\n?/g, "\n")
              .trim()
          : plain(row.description || row.descriptionRaw),
      ...(kind === "card" && {
        alt: [
          name,
          (english ? "Cost " : "비용 ") + row.cost,
          (english ? "Power " : "공격력 ") + row.attack,
          (english ? "Health " : "체력 ") + row.health,
          ...row.keywords,
          plain(row.description),
          plain(row.levelupDescription),
        ]
          .filter(Boolean)
          .join(" / "),
      }),
      rarity: row.rarityRef,
      collectible: row.collectible,
    };
    byId.set(id, entry);
    if (!byName.has(name)) byName.set(name, []);
    byName.get(name).push(entry);
  }
  for (const card of data.cards) add(card, "card", card.cardCode);
  for (const kind of ["item", "relic", "power"])
    for (const row of data[kind + "s"]) add(row, kind, row[kind + "Code"]);
  for (const key of ["keywords", "vocabTerms"])
    for (const row of data.globals[key])
      add(row, "keyword", key + ":" + row.nameRef);
  return { byId, byName };
}
