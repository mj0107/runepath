import { ChevronRight } from "lucide-react";
import { useUi } from "@/app/_components/locale";
import { memo } from "react";
import { EffectText } from "@/app/_components/guide-text/keyword-icon";
import Image from "next/image";
import { relicThumbnail } from "@/content/glossary/relics";
import { EmptyResults } from "@/app/_components/catalog-controls";
import {
  rarityLabels,
  rarityTextColors,
  type RelicEntry,
  type RelicRarity,
} from "../helpers";

export const RelicList = memo(function RelicList({
  filtered,
  activeRelic,
  hasSidebar,
  query,
  rarity,
  onSelectRelic,
  onReset,
}: {
  filtered: readonly RelicEntry[];
  activeRelic: RelicEntry | undefined;
  hasSidebar: boolean;
  query: string;
  rarity: RelicRarity | "";
  onSelectRelic: (id: string) => void;
  onReset: () => void;
}) {
  const { en, t } = useUi();
  const trimmedQuery = query.trim();
  const rarityLabel = rarity ? (en ? rarity : rarityLabels[rarity]) : "";
  const emptyMessage = en
    ? t("noRelics")
    : rarityLabel && trimmedQuery
      ? `‘${rarityLabel}’ 등급에서 ‘${trimmedQuery}’에 해당하는 유물이 없습니다.`
      : trimmedQuery
        ? `‘${trimmedQuery}’에 해당하는 유물이 없습니다.`
        : rarityLabel
          ? `‘${rarityLabel}’ 등급에 해당하는 유물이 없습니다.`
          : t("noRelics");
  return (
    <section aria-label={t("relicList")} className="min-w-0">
      {!filtered.length ? (
        <EmptyResults
          message={emptyMessage}
          action={t("showRelics")}
          onReset={onReset}
        />
      ) : (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {filtered.map((item, index) => {
            const isSelected = hasSidebar && activeRelic?.id === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  data-relic-id={item.id}
                  aria-pressed={hasSidebar ? isSelected : undefined}
                  aria-haspopup={hasSidebar ? undefined : "dialog"}
                  onClick={() => onSelectRelic(item.id)}
                  className={`flex h-full w-full items-start gap-3 rounded-[2px] border p-3.5 text-start transition-[background-color,border-color,box-shadow] duration-150 ease-out ${
                    isSelected
                      ? "relative before:absolute before:inset-y-2 before:start-0 before:border-s-4 before:border-highlight border-highlight bg-linear-to-b from-[#23375c] to-[#131d2e] shadow-[inset_0_1px_0_#fff1be2e,0_0_12px_#e6ac5b2b]"
                      : "border-[#b9995cb3] bg-[#101927cc] hover:border-highlight hover:bg-[#162338dd]"
                  }`}
                >
                  <Image
                    src={relicThumbnail(item.id)}
                    loading={index < 12 ? "eager" : "lazy"}
                    alt=""
                    width={56}
                    height={56}
                    unoptimized
                    className="size-14 shrink-0 object-contain"
                  />
                  <span className="block min-w-0 flex-1">
                    <span className="flex flex-wrap items-start justify-between gap-x-2 gap-y-1">
                      <strong className="leading-snug font-bold text-[#fff0d6]">
                        {item.name}
                      </strong>
                      <span
                        className={`shrink-0 text-[0.8125rem] font-semibold tabular-nums ${
                          item.champions.length > 0
                            ? "text-[#edbc64]"
                            : "text-muted"
                        }`}
                      >
                        {item.champions.length > 0
                          ? en
                            ? `${item.champions.length} picks`
                            : `추천 ${item.champions.length}명`
                          : t("noPicks")}
                      </span>
                    </span>
                    <span
                      className={`mt-0.5 block text-[0.8125rem] font-semibold ${rarityTextColors[item.rarity]}`}
                    >
                      {en ? item.rarity : rarityLabels[item.rarity]}
                    </span>
                    <span className="mt-1.5 line-clamp-2 text-sm leading-relaxed whitespace-pre-line text-pretty break-keep text-copy">
                      <EffectText text={item.effect} />
                    </span>
                    <span className="mt-2 block text-sm font-semibold text-accent lg:hidden">
                      {t("details")} <ChevronRight aria-hidden="true" size="1em" className="inline-block shrink-0 align-middle" />
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
});
