import { readFileSync, existsSync } from "node:fs";
import { deepStrictEqual, ok, strictEqual } from "node:assert";
const read = (path) => readFileSync(path, "utf8");
const json = (path) => JSON.parse(read(path));
const keys = (obj) => Object.keys(obj).sort();
const ko = json("messages/ko.json");
const en = json("messages/en.json");
deepStrictEqual(keys(en), keys(ko), "UI message keys");
const guides = [
  ...read("app/published-guides.ts").matchAll(/"([^"]+)":\s*"([^"]+)"/g),
];
ok(guides.length, "No published guides found");
const names = json("content/glossary/en/champions.json");
for (const [, id, slug] of guides) {
  const root = "content/guides/" + slug;
  const copy = json(root + "/guide.en.json");
  const guideSrc = read(root + "/guide.ts");
  const constSrc = read(root + "/constellation.generated.ts");
  const version = guideSrc.match(/\bversion:\s*"([^"]+)"/)?.[1];
  const powerNotes = [...guideSrc.matchAll(/\bnote:\s*"([^"]*)"/g)];
  const bonusBlock = constSrc.match(/"?bonuses"?:\s*\{([^}]*)\}/)?.[1] ?? "";
  const bonusCount = [
    ...bonusBlock.matchAll(/:\s*"(?:Bonus|Celestial|Rune|Gifts)"/g),
  ].length;
  ok(names[id], slug);
  ok(version, slug + " missing revision");
  strictEqual(copy.sourceVersion, version, slug + " needs translation");
  ok(!/[가-힣]/.test(JSON.stringify(copy)), slug + " contains Korean text");
  strictEqual(
    copy.bonus.length,
    bonusCount,
    slug + " bonus count mismatch",
  );
  if (/\bpowersNote\s*:/.test(guideSrc))
    ok(copy.powersNote?.trim(), slug + " missing powersNote");
  if (powerNotes.length > 0 && /\bpowers\s*:/.test(guideSrc))
    ok(copy.notes.length > 0, slug + " missing power notes");
  strictEqual(
    copy.builds.filter((build) => build.zoeTip?.trim()).length,
    [...guideSrc.matchAll(/\bzoeTip:/g)].length,
    slug + " Zoe tip count mismatch",
  );
  for (const line of [
    ...Object.values(copy.overview),
    ...copy.growth.flat(),
    ...copy.tactics.flat(),
    ...copy.bonus.flat(),
    ...copy.builds.map((b) => b.tip),
    copy.acquisition,
  ])
    ok(line?.trim(), slug + " missing text");
}
for (const kind of ["relics", "items", "powers"]) {
  deepStrictEqual(
    keys(json("content/glossary/en/" + kind + ".json")),
    keys(json("content/glossary/" + kind + ".generated.json")),
    kind,
  );
}
for (const kind of ["previews", "cards"]) {
  for (const id of keys(json("content/glossary/en/" + kind + ".json")))
    ok(existsSync("public/lor/cards/en/" + id + ".webp"), "Missing card " + id);
}
console.log(
  "Checked " +
    guides.length +
    " English guides and " +
    keys(en).length +
    " UI messages.",
);
