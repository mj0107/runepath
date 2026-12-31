"use client";

import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { BookOpen, Compass, Globe } from "lucide-react";
import type {
  AdventureFilterState,
  CampaignProgressSummary,
} from "@/content/adventures";
import { useModalDialog, useSheetViewport } from "./reward-panel";
import styles from "./world-map.module.css";

interface CampaignSelectorProps {
  en: boolean;
  currentCampaign: AdventureFilterState["campaign"];
  worldSummary: CampaignProgressSummary;
  nightmareSummary: CampaignProgressSummary;
  championSummary: CampaignProgressSummary;
  totalAdventures: number;
  onSelect: (campaign: AdventureFilterState["campaign"]) => void;
  onClose: () => void;
}

const enPlurals = new Intl.PluralRules("en-US");

function enCount(count: number, one: string, other: string): string {
  return `${count} ${enPlurals.select(count) === "one" ? one : other}`;
}

export function CampaignSelector({
  en,
  currentCampaign,
  worldSummary,
  nightmareSummary,
  championSummary,
  totalAdventures,
  onSelect,
  onClose,
}: CampaignSelectorProps) {
  const { isShortMobile } = useSheetViewport();
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);

  useModalDialog(dialogRef, true);

  useEffect(() => {
    backRef.current?.focus({ preventScroll: true });
  }, []);

  const worldPct =
    worldSummary.fixedTotalSteps > 0
      ? Math.round((worldSummary.fixedClaimedSteps / worldSummary.fixedTotalSteps) * 100)
      : 0;
  const nightmareFixedPct =
    nightmareSummary.fixedTotalSteps > 0
      ? Math.round(
          (nightmareSummary.fixedClaimedSteps / nightmareSummary.fixedTotalSteps) * 100,
        )
      : 0;
  const championPct =
    championSummary.fixedTotalSteps > 0
      ? Math.round(
          (championSummary.fixedClaimedSteps / championSummary.fixedTotalSteps) * 100,
        )
      : 0;

  const cards = [
    {
      id: "world" as const,
      title: en ? "World Adventures" : "세계 모험",
      countLabel: en
        ? enCount(worldSummary.adventureCount, "adventure", "adventures")
        : `${worldSummary.adventureCount}개 모험`,
      image: "/lor/champions/640/01DE012.webp",
      imagePos: "object-top",
      progressPct: worldPct,
      progressText: `${worldSummary.fixedClaimedSteps}/${worldSummary.fixedTotalSteps}`,
      progressSrLabel: en
        ? `${worldSummary.fixedClaimedSteps} of ${worldSummary.fixedTotalSteps} rewards claimed`
        : `보상 ${worldSummary.fixedTotalSteps}개 중 ${worldSummary.fixedClaimedSteps}개 획득`,
      icon: (
        <Compass aria-hidden="true" className="size-6 text-[#9fe8ff]" />
      ),
      accentClass:
        currentCampaign === "world"
          ? "border-[#ffdd8b] shadow-[0_0_0_1px_#ffdd8b66,0_16px_40px_#000b]"
          : "border-ornament/55 hover:border-highlight",
    },
    {
      id: "nightmare" as const,
      title: en ? "Nightmare" : "악몽",
      countLabel: en
        ? enCount(nightmareSummary.adventureCount, "adventure", "adventures")
        : `${nightmareSummary.adventureCount}개 모험`,
      image: "/lor/champions/640/98RU004.webp",
      imagePos: "object-center",
      progressPct: nightmareFixedPct,
      progressText: en
        ? `Fixed ${nightmareSummary.fixedClaimedSteps}/${nightmareSummary.fixedTotalSteps} / Zoe ${nightmareSummary.variableClaimedSteps}`
        : `고정 ${nightmareSummary.fixedClaimedSteps}/${nightmareSummary.fixedTotalSteps} / 조이 ${nightmareSummary.variableClaimedSteps}개`,
      progressSrLabel: en
        ? `${enCount(nightmareSummary.claimedSteps, "reward", "rewards")} claimed: ${nightmareSummary.fixedClaimedSteps} of ${nightmareSummary.fixedTotalSteps} fixed, ${nightmareSummary.variableClaimedSteps} Zoe`
        : `보상 ${nightmareSummary.claimedSteps}개 획득: 고정 ${nightmareSummary.fixedTotalSteps}개 중 ${nightmareSummary.fixedClaimedSteps}개, 조이 ${nightmareSummary.variableClaimedSteps}개`,
      icon: (
        <Image
          src="/lor/maps/maplayericon_hard.webp"
          alt=""
          width={28}
          height={28}
          unoptimized
          className="size-7 object-contain"
        />
      ),
      accentClass:
        currentCampaign === "nightmare"
          ? "border-[#ffdd8b] shadow-[0_0_0_1px_#ffdd8b66,0_16px_40px_#000b]"
          : "border-[#c96a5b]/70 hover:border-[#ffb3a3]",
    },
    {
      id: "champion" as const,
      title: en ? "Champion Campaigns" : "챔피언 캠페인",
      countLabel: en
        ? enCount(championSummary.adventureCount, "adventure", "adventures")
        : `${championSummary.adventureCount}개 모험`,
      image: "/lor/champions/640/01PZ040.webp",
      imagePos: "object-top",
      progressPct: championPct,
      progressText: `${championSummary.fixedClaimedSteps}/${championSummary.fixedTotalSteps}`,
      progressSrLabel: en
        ? `${championSummary.fixedClaimedSteps} of ${championSummary.fixedTotalSteps} rewards claimed`
        : `보상 ${championSummary.fixedTotalSteps}개 중 ${championSummary.fixedClaimedSteps}개 획득`,
      icon: (
        <BookOpen aria-hidden="true" className="size-6 text-[#ffdd8b]" />
      ),
      accentClass:
        currentCampaign === "champion"
          ? "border-[#ffdd8b] shadow-[0_0_0_1px_#ffdd8b66,0_16px_40px_#000b]"
          : "border-[#6fa8dc]/70 hover:border-[#9bc8f0]",
    },
  ];

  const content = (
    <div
      ref={dialogRef}
      id="worldmap-campaign-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
      className={`${styles.campaignEnter} thin-scrollbar fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-[#070d17]/94 backdrop-blur-md`}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className={`mx-auto flex min-h-full w-full max-w-5xl flex-col px-4 sm:px-6 ${
          isShortMobile ? "py-3" : "py-5 sm:py-8"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              ref={backRef}
              type="button"
              onClick={onClose}
              aria-label={en ? "Back to world map" : "월드맵으로 돌아가기"}
              className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-[#8795ab] bg-linear-to-b from-[#334b70] to-[#132030] shadow-[inset_0_0_0_3px_#142032,0_3px_8px_#0008] transition-[border-color,filter,scale] duration-150 ease-out hover:border-[#fff0c2] hover:brightness-125 active:scale-[0.96]"
            >
              <Image
                src="/lor/maps/worldmaphud_backbutton_icon.webp"
                alt=""
                width={18}
                height={22}
                unoptimized
                className="h-auto w-[36%] -translate-x-px"
              />
            </button>
            <h2
              id={titleId}
              className="text-xl leading-tight font-bold text-balance text-title sm:text-2xl"
            >
              {en ? "Campaigns" : "캠페인"}
            </h2>
          </div>

          <button
            type="button"
            aria-pressed={currentCampaign === "all"}
            onClick={() => onSelect("all")}
            className={`inline-flex min-h-11 items-center gap-2 rounded-[4px] border px-3.5 text-sm font-semibold tabular-nums transition-[border-color,color,background-color,scale] duration-150 ease-out active:scale-[0.96] ${
              currentCampaign === "all"
                ? "border-[#ffdd8b] bg-[#2a2315] text-title shadow-[0_0_0_1px_#ffdd8b44]"
                : "border-edge bg-[#111c2d] text-parchment hover:border-highlight hover:text-title"
            }`}
          >
            <Globe aria-hidden="true" className="size-4 text-accent" />
            <span>
              {en
                ? `View all (${totalAdventures})`
                : `전체 보기 (${totalAdventures})`}
            </span>
            {currentCampaign === "all" && (
              <span className="rounded-[2px] bg-[#ffdd8b] px-1.5 py-0.5 text-[0.6875rem] leading-tight font-bold text-[#14110b]">
                {en ? "Active" : "활성"}
              </span>
            )}
          </button>
        </div>

        <section
          aria-label={en ? "Available campaigns" : "상시 캠페인"}
          className={isShortMobile ? "mt-4" : "mt-7 sm:mt-9"}
        >
          <h3 className="text-sm font-bold text-heading">
            {en ? "Available campaigns" : "상시 캠페인"}
          </h3>

          {/* lg 이상 3열에서는 subgrid 3행(아트워크/제목/한 줄 진행도 푸터)을 gap-y-0으로 공유해 같은 y좌표로 맞춘다. */}
          <div className="mt-3 grid grid-cols-1 gap-x-4 gap-y-4 lg:grid-cols-3 lg:gap-y-0">
            {cards.map((card) => {
              const active = currentCampaign === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelect(card.id)}
                  data-campaign-card={card.id}
                  className={`group relative grid grid-rows-[auto_auto_auto] overflow-hidden rounded-[6px] border-2 bg-[#0d1624] text-start transition-[border-color,box-shadow,scale] duration-150 ease-out active:scale-[0.98] lg:row-span-3 lg:grid-rows-subgrid ${card.accentClass}`}
                >
                  <Image
                    src={card.image}
                    alt=""
                    fill
                    unoptimized
                    className={`object-cover ${card.imagePos} motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-[#070d16]/95 via-[#070d16]/62 via-40% to-[#070d16]/12"
                  />

                  {/* Row 1: 넓은 아트워크 + 좌상단 아이콘 + 활성 리본 (인라인 흐름으로 200% 확대 시에도 겹침 방지) */}
                  <div
                    className={`relative flex flex-wrap items-start justify-between gap-2 p-3 ${
                      isShortMobile ? "min-h-20" : "min-h-32 sm:min-h-44"
                    }`}
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-ornament/75 bg-[#0d1624]/88 shadow-[0_4px_12px_#000a]">
                      {card.icon}
                    </span>

                    {active && (
                      <span className="rounded-[3px] border border-[#fff0be] bg-[#ffdd8b] px-2.5 py-0.5 text-xs leading-tight font-bold whitespace-nowrap text-[#15110a] shadow-[0_2px_8px_#000a]">
                        {en ? "Active" : "활성"}
                      </span>
                    )}
                  </div>

                  {/* Row 2: 제목 + 모험 수 (전용 하단 스크림으로 밝은 아트워크 위 AAA 대비 보장) */}
                  <div
                    data-card-title
                    className="relative flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 bg-linear-to-t from-[#070d16]/85 via-[#070d16]/72 to-transparent px-3.5 pt-5 pb-2.5 [text-shadow:0_2px_6px_#000]"
                  >
                    <strong className="text-xl leading-tight font-bold text-title sm:text-2xl">
                      {card.title}
                    </strong>
                    <span className="shrink-0 text-xs font-semibold text-accent tabular-nums">
                      {card.countLabel}
                    </span>
                  </div>

                  {/* Row 3: 한 줄 진행도 막대 + 숫자 푸터 (200% 확대 시 wrap 허용하되 첫 행 기준 막대 y좌표 유지) */}
                  <div
                    data-card-footer
                    className="relative flex flex-wrap content-start items-center gap-x-2.5 gap-y-1.5 border-t border-ornament/35 bg-[#080f1a]/94 px-3.5 py-2.5 backdrop-blur-xs"
                  >
                    <div
                      aria-hidden="true"
                      data-card-bar
                      className="flex min-h-4.5 min-w-12 flex-1 items-center"
                    >
                      <div className="h-2.5 w-full overflow-hidden rounded-full border border-ornament/55 bg-[#0a121d]">
                        <div
                          className={`h-full transition-[width] duration-200 ease-out ${
                            card.id === "nightmare"
                              ? "bg-linear-to-r from-[#c95645] to-[#f49d6e]"
                              : card.id === "champion"
                                ? "bg-linear-to-r from-[#4b83b8] to-[#9bc8f0]"
                                : "bg-linear-to-r from-[#b88635] to-[#ffdd8b]"
                          }`}
                          style={{ width: `${card.progressPct}%` }}
                        />
                      </div>
                    </div>
                    <span className="shrink-0 text-xs leading-4.5 font-semibold text-parchment tabular-nums lg:whitespace-nowrap">
                      <span aria-hidden="true">{card.progressText}</span>
                      <span className="sr-only">{card.progressSrLabel}</span>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <p className="mt-4 rounded-[4px] border border-ornament/35 bg-[#0d1624]/85 px-3.5 py-2 text-xs leading-relaxed text-muted">
          {en
            ? `Progress is saved locally and active filters stay on switch. The Nightmare bar tracks the ${nightmareSummary.fixedAdventureCount} fixed adventures (${nightmareSummary.fixedTotalSteps}) only.`
            : `진행도는 이 브라우저에 저장되며 캠페인 전환 시 필터는 유지됩니다. 악몽 막대는 고정 ${nightmareSummary.fixedAdventureCount}개 모험(${nightmareSummary.fixedTotalSteps}개)만 집계합니다.`}
        </p>
      </div>
    </div>
  );

  // @container/adventure(container-type: inline-size)가 position: fixed 기준 박스를 가로채지 않도록 body로 포털한다.
  if (typeof document !== "undefined") {
    return createPortal(content, document.body);
  }
  return content;
}
