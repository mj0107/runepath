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
const notes: Record<string, [string, string[]][]> = {
  "2026-12-24": [
    [
      "Power tooltips in caution notes",
      [
        "Hover over or tap a power name in the caution notes to see its effect in nine guides, including Aatrox and Azir.",
        "Added missing power names to five English guides.",
      ],
    ],
    [
      "Removed Overprepared from Aatrox’s recommended powers",
      ["At 2 stars, Aatrox starts with two pieces of Darkin Equipment. The guide now explains why to skip Overprepared when you’re short on cheap units."],
    ],
  ],
  "2026-12-23": [
    [
      "Added a Starforged Gauntlets build to the Aatrox guide",
      [
        "If you don’t have The Darkin Blade, equip Luminous Orb to get the same extra starting mana.",
        "Explained how to use Hidden Tome to refill spell mana for World Ender.",
      ],
    ],
    [
      "Recommended power tooltips in guide text",
      [
        "Hover recommended powers mentioned in a guide to check their effects and jump straight to the recommended powers section.",
        "Fixed tooltips misreading parts of power names such as Titanic inside Titanic Wake.",
      ],
    ],
    [
      "Added Titanic Wake and a Stacked Deck build to the Darius guide",
      [
        "See which powers to reroll for with Loaded Dice and which relics to equip when your support champion leads the attack.",
        "Tightened ability and relic descriptions to match their in-game effects.",
      ],
    ],
    [
      "Polished the Korean champion guides",
      ["Reviewed 90 guides and revised 154 passages across 73 champions."],
    ],
    [
      "Fixed a navigation error when opening champion guides",
      ["Both Korean and English pages now show a message while the guide loads."],
    ],
    [
      "Group same-day patch notes by topic",
      [
        "When multiple updates land on the same day, each topic now has its own heading and related links.",
      ],
    ],
    [
      "Added Get Jinxed! to 15 champion guides",
      [
        "Added Get Jinxed! to the recommended powers for 15 champions, including Swain, Annie, Jhin, Lux and Veigar.",
      ],
    ],
    [
      "Filter champions by region with one tap on mobile",
      [
        "All region buttons are now visible at once. Tap the selected region again to clear the region filter.",
      ],
    ],
  ],
  "2026-12-21": [
    [
      "English guides and language switching",
      [
        "Use the language toggle in the menu to view any page in Korean or English. You can search for champions in either language.",
        "Invalid links under /en now show an English error page with a link back to the English champion list.",
        "Switching languages now keeps your scroll position.",
      ],
    ],
    [
      "In-game relic layouts and expanded builds",
      [
        "Compare builds before and after unlocking a star. For example, Vayne switches from Fear-Cleaving Axe to Hidden Tome at six stars.",
        "Build buttons show all three relics. Swapping relics also updates the icons and rarity counts.",
        "Vladimir and Kindred have a swap menu for each customizable slot. Kindred can equip two copies of the same summon relic.",
        "Relic names now sit above their rarity and effect. Text wraps under the icons at larger font sizes.",
        "The relic directory now lists relics in the same order as their icons.",
        "Yuumi’s builds show recommended star levels and explain which relics to use before and after Manaflow.",
      ],
    ],
    [
      "Tooltip fixes, search snippets and patch notes",
      [
        "Fixed Equip tooltips appearing when referring to relics or runes.",
        "Mana Gem no longer triggers the Gem card tooltip.",
        "Each guide now has a search description that highlights the champion’s game plan.",
        "Each day’s patch notes now list additions first, followed by updates and removals.",
      ],
    ],
  ],
  "2026-12-20": [
    [
      "Recommended powers for all 90 champions",
      [
        "Open Powers to see effects and rarities. Core picks appear first.",
        "Guide navigation now has larger touch targets and more space for long labels.",
        "Removed direct links to game data files from the sources list.",
      ],
    ],
  ],
  "2026-12-19": [
    [
      "Champion guides and relic directory launched",
      [
        "Browse mulligan advice, strategy tips and relic builds for each champion.",
        "Select a star power to locate it on the map. Open card and keyword descriptions within the guide.",
        "Search by name or filter by rarity to see which champions use a relic.",
      ],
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
  const translatedSections = notes[u.date];
  if (!translatedSections || translatedSections.length !== u.sections.length)
    throw Error("Missing patch note sections for " + u.date);
  return {
    ...u,
    sections: u.sections.map((section, sectionIndex) => {
      const [title, lines] = translatedSections[sectionIndex];
      if (lines.length !== section.changes.length)
        throw Error("Missing patch notes for " + u.date);
      return {
        ...section,
        title,
        changes: section.changes.map((c, i) => ({ ...c, text: lines[i] })),
        links: section.links.map(({ href }) => ({
          href: href === "/" ? "/en" : "/en" + href,
          label:
            href === "/"
              ? "Champions"
              : href === "/relics"
                ? "Relics"
                : championNames[href.split("/")[2]] + " guide",
        })),
        champions: section.champions?.map((row) => ({
          ...row,
          name: championNames[row.slug],
          revision: revisions[row.slug],
          core: row.core.map(translatePower),
          others: row.others.map(translatePower),
        })),
      };
    }),
  };
});
