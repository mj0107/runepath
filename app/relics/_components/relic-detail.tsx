import { useUi } from "@/app/_components/locale";
import { EffectText } from "@/app/_components/guide-text/keyword-icon";
import Image from "next/image";
import { relicThumbnail } from "@/content/glossary/relics";
import Link from "next/link";
import { championThumbnail } from "@/app/catalog";
import { rarityTextColors, rarityLabels, type RelicEntry } from "../helpers";

export function RelicDetailContent({
  relic,
  relicNames,
  hideTitle = false,
}: {
  relic: RelicEntry;
  relicNames: Record<string, string>;
  hideTitle?: boolean;
}) {
  const { en, t } = useUi();
  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3.5">
        <Image
          src={relicThumbnail(relic.id)}
          alt=""
          width={64}
          height={64}
          unoptimized
          className="size-16 shrink-0 object-contain"
        />
        <div className="min-w-0 flex-1">
          {!hideTitle && (
            <h2 className="text-xl font-bold text-balance text-[#ffe2aa]">
              {relic.name}
            </h2>
          )}
          <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.8125rem]">
            <span className={`font-semibold ${rarityTextColors[relic.rarity]}`}>
              {en ? relic.rarity : rarityLabels[relic.rarity]}
            </span>
            <span className="text-[#edbc64] tabular-nums">
              {relic.champions.length > 0
                ? en
                  ? `${relic.champions.length} champions`
                  : `추천 챔피언 ${relic.champions.length}명`
                : t("noBuilds")}
            </span>
          </div>
          <p className="mt-2.5 text-[0.9375rem] leading-relaxed whitespace-pre-line text-pretty break-keep text-[#ddd9d6]">
            <EffectText text={relic.effect} />
          </p>
        </div>
      </div>

      <div className="border-t border-[#d6ad6633] pt-4">
        <h3 className="mb-3 text-base font-bold text-heading">
          {t("relicUsers")}
        </h3>
        {relic.champions.length === 0 ? (
          <p className="rounded-[2px] border border-[#b9995c33] bg-[#10192599] px-4 py-5 text-center text-sm text-pretty break-keep text-muted">
            {t("unused")}
          </p>
        ) : (
          <ul className="space-y-2.5">
            {relic.champions.map(({ champion: champ, builds }) => (
              <li
                key={champ.id}
                className="[contain-intrinsic-block-size:auto_140px] [content-visibility:auto]"
              >
                <Link
                  href={`${en ? "/en" : ""}/champions/${champ.slug}#relics`}
                  className="@container block rounded-[2px] border border-[#b9995c99] bg-[#131e30b3] p-3 transition-[background-color,border-color] duration-150 ease-out hover:border-highlight hover:bg-[#1a2942cc]"
                >
                  <div className="flex flex-col items-start gap-3 @[13rem]:flex-row @[13rem]:items-center">
                    <div className="relative size-11 shrink-0 overflow-hidden rounded-full border border-edge bg-[#141219]">
                      <Image
                        src={championThumbnail(champ.id, 384)}
                        alt=""
                        fill
                        unoptimized
                        className="object-cover outline outline-offset-[-1px] outline-white/10"
                        style={{ objectPosition: `${champ.focus}% center` }}
                      />
                    </div>
                    <div className="max-w-full min-w-0 @[13rem]:flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                        <span className="font-bold text-[#f4bf51]">
                          {champ.name}
                        </span>
                        <span className="text-[0.8125rem] text-muted">
                          {champ.region}
                        </span>
                      </div>
                      <ul className="mt-1.5 space-y-2">
                        {builds.map((build, idx) => (
                          <li
                            key={`${build.slots.join("-")}-${idx}`}
                            className="border-t border-[#b9995c26] pt-1.5 first:border-0 first:pt-0"
                          >
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm">
                              <span className="min-w-0 font-semibold break-keep [overflow-wrap:anywhere] text-[#eee4d4]">
                                {build.slots
                                  .map((id) => relicNames[id] ?? id)
                                  .join(" / ")}
                              </span>
                              {build.count > 1 && (
                                <span className="rounded-[2px] border border-[#f0ca8088] bg-[#324c7e66] px-1.5 py-0.5 text-xs font-bold text-[#ffdc90] tabular-nums">
                                  ×{build.count}
                                </span>
                              )}
                              {build.choice && (
                                <span className="rounded-[2px] border border-[#d3af6e66] bg-[#19394f66] px-1.5 py-0.5 text-xs font-medium text-[#e6c78c]">
                                  {build.choice.repeatable
                                    ? t("repeat")
                                    : t("optional")}
                                </span>
                              )}
                            </div>
                            {build.condition && (
                              <p className="mt-0.5 text-[0.8125rem] text-muted">
                                {build.condition}
                              </p>
                            )}
                            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                              {build.slots.map((slotId, slotIdx) => {
                                const isCurrent = slotId === relic.id;
                                const slotName = relicNames[slotId] ?? slotId;
                                return (
                                  <span
                                    key={`${slotId}-${slotIdx}`}
                                    title={slotName}
                                    className={`inline-flex size-7 items-center justify-center rounded-[2px] border ${
                                      isCurrent
                                        ? "border-highlight bg-[#324c7e88]"
                                        : "border-[#b9995c44] bg-[#0e1624aa] opacity-80"
                                    }`}
                                  >
                                    <Image
                                      src={relicThumbnail(slotId)}
                                      alt={slotName}
                                      width={22}
                                      height={22}
                                      unoptimized
                                      className="size-5.5 object-contain"
                                    />
                                  </span>
                                );
                              })}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
