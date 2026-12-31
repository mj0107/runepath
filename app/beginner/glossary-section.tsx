"use client";

import { GuideText } from "@/app/_components/guide-text";
import { useUi } from "@/app/_components/locale";
import { roster } from "@/app/catalog";
import { championNames } from "@/app/en/i18n";
import { publishedGuides } from "@/app/published-guides";
import {
  glossaryChampionSlugs,
  glossaryGroups,
} from "@/content/beginner-guide";
import { createGlossary } from "@/content/glossary";

const championBySlug = new Map(
  roster.flatMap((c) => {
    const slug = publishedGuides[c.id];
    return slug ? [[slug, c] as const] : [];
  }),
);

const koCards: Record<string, { id: string; description: string }> = {};
const enCards: Record<string, { id: string; description: string }> = {};

for (const slug of glossaryChampionSlugs) {
  const champ = championBySlug.get(slug);
  if (!champ) continue;
  koCards[champ.name] = { id: champ.id, description: "" };
  const enName = championNames[champ.id];
  if (enName) {
    enCards[enName] = { id: champ.id, description: "" };
  }
}

const koGlossary = createGlossary(koCards, {}, [], false);
const enGlossary = createGlossary(enCards, {}, [], true);

export function GlossarySection() {
  const { en } = useUi();
  const lang = en ? "en" : "ko";
  const glossary = en ? enGlossary : koGlossary;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {glossaryGroups.map((group) => {
        const isRelics = group.id === "relics";
        return (
          <div
            key={group.id}
            className={`rounded-[2px] border border-ornament/30 bg-[#111926e6] p-5 ${
              isRelics ? "md:col-span-2" : ""
            }`}
          >
            <h3 className="border-b border-ornament/20 pb-2 text-lg leading-[1.3] font-bold text-heading">
              {group.title[lang]}
            </h3>
            <dl
              className={`mt-2 text-[0.9375rem] leading-[1.55] ${
                isRelics
                  ? "grid divide-y divide-ornament/15 md:grid-cols-2 md:gap-x-8 md:divide-y-0"
                  : "divide-y divide-ornament/15"
              }`}
            >
              {group.entries.map((item, idx) => (
                <div
                  key={item.term.en}
                  className={`grid grid-cols-1 gap-x-3 gap-y-0.5 py-2.5 sm:grid-cols-[6.75rem_minmax(0,1fr)] ${
                    isRelics && idx < group.entries.length - 2
                      ? "md:border-b md:border-ornament/15"
                      : ""
                  }`}
                >
                  <dt className="font-bold text-title">{item.term[lang]}</dt>
                  <dd className="min-w-0 text-copy">
                    <GuideText text={item.desc[lang]} glossary={glossary} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        );
      })}
    </div>
  );
}
