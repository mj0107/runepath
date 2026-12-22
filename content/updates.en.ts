import { updates } from "./updates";
import { publishedGuides } from "@/app/published-guides";
import names from "./glossary/en/champions.json";
import powers from "./glossary/en/powers.json";
import original from "./glossary/powers.generated.json";
const powerNames = new Map(
  Object.entries(original).map(([id, p]) => [
    p.name,
    powers[id as keyof typeof powers].name,
  ]),
);
const championNames = Object.fromEntries(
  Object.entries(names).map(([id, name]) => [publishedGuides[id], name]),
);
const notes: Record<string, [string, string[]]> = {
  "2026-12-23": [
    "Filter champions by region with one tap on mobile",
    [
      "Added Get Jinxed! to the recommended powers for 15 champions, including Swain, Annie, Jhin, Lux and Veigar.",
      "All region buttons are now visible at once. Tap the selected region again to clear the region filter.",
    ],
  ],
  "2026-12-21": [
    "English guides and in-game relic layouts",
    [
      "Each day’s patch notes now list additions first, followed by updates and removals.",
      "Invalid links under /en now show an English error page with a link back to the English champion list.",
      "Each guide now has a search description that highlights the champion’s game plan.",
      "Fixed Equip tooltips appearing when referring to relics or runes.",
      "Switching languages now keeps your scroll position.",
      "Use the language toggle in the menu to view any page in Korean or English. You can search for champions in either language.",
      "The relic directory now lists relics in the same order as their icons.",
      "Compare builds before and after unlocking a star. For example, Vayne switches from Fear-Cleaving Axe to Hidden Tome at six stars.",
      "Build buttons show all three relics. Swapping relics also updates the icons and rarity counts.",
      "Relic names now sit above their rarity and effect. Text wraps under the icons at larger font sizes.",
      "Vladimir and Kindred have a swap menu for each customizable slot. Kindred can equip two copies of the same summon relic.",
      "Mana Gem no longer triggers the Gem card tooltip.",
      "Yuumi’s builds show recommended star levels and explain which relics to use before and after Manaflow.",
    ],
  ],
  "2026-12-20": [
    "Recommended powers for all 90 champions",
    [
      "Open Powers to see effects and rarities. Core picks appear first.",
      "Guide navigation now has larger touch targets and more space for long labels.",
      "Removed direct links to game data files from the sources list.",
    ],
  ],
  "2026-12-19": [
    "Champion guides and relic directory launched",
    [
      "Browse mulligan advice, strategy tips and relic builds for each champion.",
      "Select a star power to locate it on the map. Open card and keyword descriptions within the guide.",
      "Search by name or filter by rarity to see which champions use a relic.",
    ],
  ],
};
const revisions: Record<
  string,
  (string | { before: string; after: string })[]
> = {
  aatrox: [
    "If you already have The Beast Within, give Crush",
    { before: " (P0071)", after: "" },
    " a lower priority.",
  ],
  jayce: [
    "Avoid Spellslinger",
    { before: " (P0113)", after: "" },
    " and Vestige of Helia",
    { before: " (P0234)", after: "" },
    ". Reducing a spell to 5 mana prevents 6-cost synergies.",
  ],
  lux: [
    "It’s safer to ",
    { before: "pick", after: "choose" },
    " mana gem powers first.",
  ],
  udyr: [
    "Misbegotten Creation",
    { before: " (P0485)", after: "" },
    " and Apprehensive",
    { before: " (P0874)", after: "" },
    " disrupt Stance Swap.",
  ],
  "aurelion-sol": [
    "Watch for adventure ",
    { before: "modifiers", after: "rules" },
    " that raise the cost of created cards.",
  ],
};
function translatePower(name: string) {
  const translated = powerNames.get(name);
  if (!translated) throw Error("Missing power translation: " + name);
  return translated;
}
export const englishUpdates = updates.map((u) => {
  const [title, lines] = notes[u.date];
  if (lines.length !== u.changes.length)
    throw Error("Missing patch notes for " + u.date);
  return {
    ...u,
    title,
    changes: u.changes.map((c, i) => ({ ...c, text: lines[i] })),
    links: u.links.map(({ href }) => ({
      href: href === "/" ? "/en" : "/en" + href,
      label:
        href === "/"
          ? "Champions"
          : href === "/relics"
            ? "Relics"
            : championNames[href.split("/")[2]] + " guide",
    })),
    champions: u.champions?.map((row) => ({
      ...row,
      name: championNames[row.slug],
      revision: revisions[row.slug],
      core: row.core.map(translatePower),
      others: row.others.map(translatePower),
    })),
  };
});
