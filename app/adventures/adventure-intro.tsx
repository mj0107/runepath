import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Star } from "lucide-react";
import { regionLogo, regionIcons } from "@/app/catalog";
import { localPath, regionName } from "@/app/ui";
import { championNames } from "@/app/en/i18n";
import powers from "@/content/glossary/powers.generated.json";
import englishPowers from "@/content/glossary/en/powers.json";
import adventure from "@/content/adventures/zoe.json";
import { AdventureDetails } from "./adventure-details";
import { AdventureRewards } from "./adventure-rewards";

export function AdventureIntro({ en }: { en: boolean }) {
  const lang = en ? "en" : "ko";
  const glossary: Record<string, { name: string; effect: string }> = en
    ? englishPowers
    : powers;
  const region = en
    ? regionName(adventure.region)
    : Object.keys(regionIcons).find(
        (key) => regionIcons[key] === adventure.region,
      );
  const bossName = en ? championNames[adventure.boss] : "조이";

  const powerList = (ids: string[]) => (
    <ul className="space-y-2.5">
      {ids.map((id) => (
        <li key={id} className="flex items-start gap-2.5">
          <Image
            src={`/lor/powers/${id}.webp`}
            alt=""
            width={36}
            height={36}
            unoptimized
            className="mt-0.5 size-9 shrink-0"
          />
          <div className="min-w-0">
            <strong className="block text-[0.9375rem] font-bold leading-snug text-title">
              {glossary[id].name}
            </strong>
            <p className="mt-0.5 text-[0.84375rem] leading-[1.45] text-parchment/90">
              {glossary[id].effect}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="break-keep [overflow-wrap:anywhere]">
      <div className="relative isolate flex min-h-48 flex-col justify-between overflow-hidden px-5 py-4 sm:min-h-52 sm:px-7 lg:min-h-48 lg:px-5 lg:py-4">
        <Image
          src={`/lor/champions/${adventure.boss}.webp`}
          alt=""
          fill
          unoptimized
          loading="eager"
          className="-z-20 object-cover object-[38%_36%]"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#0d1923] via-[#0d1923c8] via-55% to-[#0d192355]" />

        <div className="flex items-center justify-between gap-2">
          <Link
            href={localPath("/adventures#targon", en)}
            className="inline-flex min-h-11 items-center gap-1 rounded-full border border-ornament bg-[#101b2be6] ps-2 pe-4 text-sm font-bold text-title hover:border-title hover:bg-[#25364d]"
          >
            <ChevronLeft aria-hidden="true" size={20} />
            {en ? "World map" : "월드맵"}
          </Link>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#ffbf68]/60 bg-[#101b2be6] px-3 py-1.5 text-sm font-bold text-title tabular-nums">
            <Star
              className="size-4 fill-[#f47745] text-[#ffbf68]"
              aria-hidden="true"
            />
            <span className="sr-only">{en ? "Recommended level " : "추천 레벨 "}</span>
            {adventure.stars}
            <span className="sr-only">{en ? " stars" : "성"}</span>
          </span>
        </div>

        <div className="mt-6">
          <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-accent">
            <Image
              src={regionLogo(adventure.region)}
              alt=""
              width={22}
              height={22}
              unoptimized
              className="size-5.5 shrink-0"
            />
            <span>
              {region} / {adventure.campaign[lang]} {en ? "Adventure" : "모험"}
            </span>
          </p>
          <h1 className="mt-1.5 text-[clamp(1.65rem,2.6vw,2.15rem)] leading-tight font-bold text-title drop-shadow">
            {adventure.name[lang]}
          </h1>
          <p className="mt-1 text-sm font-medium text-parchment">
            {en ? "Final boss" : "최종 보스"}: <strong className="text-title">{bossName}</strong>
          </p>
        </div>
      </div>

      <div className="space-y-3.5 px-5 pt-3.5 pb-6 sm:px-7 lg:px-5 lg:pb-6">
        <div className="rounded-md border border-ornament/40 bg-[#101b29]/90 px-3.5 py-2">
          <AdventureRewards en={en} />
        </div>

        <section
          aria-labelledby="core-strategy-heading"
          className="border-l-2 border-accent bg-[#1a2b40]/85 px-3.5 py-2.5"
        >
          <h2
            id="core-strategy-heading"
            className="text-sm font-bold text-accent"
          >
            {en ? "Core strategy" : "핵심 공략"}
          </h2>
          <p className="mt-0.5 text-[0.875rem] leading-[1.5] text-parchment">
            {en
              ? "Use area damage to clear Poros before Round End so they can’t turn into champions. Leave the enemy with at most one champion before hitting their Nexus."
              : "포로가 챔피언으로 변하기 전에 광역 피해로 정리하세요. 적 챔피언을 한 명 이하로 줄여야 넥서스에 피해를 줄 수 있습니다."}
          </p>
        </section>

        <section
          aria-labelledby="special-rules-heading"
          className="border-t border-ornament/40 pt-3"
        >
          <h2
            id="special-rules-heading"
            className="mb-2.5 text-base font-bold text-heading"
          >
            {en ? "Special rules" : "특별 규칙"}
          </h2>
          {powerList(adventure.rules)}
        </section>

        <AdventureDetails
          title={en ? "Final boss powers" : "최종 보스 능력"}
          count={adventure.bossPowers.length}
        >
          {powerList(adventure.bossPowers)}
        </AdventureDetails>

        <AdventureDetails
          title={en ? "Recommended powers" : "추천 능력"}
          count={adventure.recommended.length}
        >
          {powerList(adventure.recommended)}
        </AdventureDetails>
      </div>
    </div>
  );
}
