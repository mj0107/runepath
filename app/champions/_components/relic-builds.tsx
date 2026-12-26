"use client";
import { localPath } from "@/app/ui";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { useUi } from "@/app/_components/locale";

import { Dialog } from "@/app/_components/dialog";
import { GuideText, StarPowerLink } from "./guide-text";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Build, RelicChoice } from "@/content/guides/types";
import englishRelics from "@/content/glossary/en/relics.json";
import {
  relics as koreanRelics,
  relicThumbnail,
} from "@/content/glossary/relics";
import {
  rarityLabels,
  rarityOrder,
  rarityTextColors,
  type RelicRarity,
} from "@/app/relics/helpers";

const shortRarityLabels: Record<RelicRarity, string> = {
  Epic: "서사",
  Rare: "희귀",
  Common: "일반",
};

function summarizeBuildRarities(slots: Build["slots"]) {
  const counts: Record<RelicRarity, number> = {
    Epic: 0,
    Rare: 0,
    Common: 0,
  };
  for (const id of slots) {
    const rarity = koreanRelics[id].rarity as RelicRarity;
    counts[rarity] += 1;
  }
  return rarityOrder
    .filter((rarity) => counts[rarity] > 0)
    .map((rarity) => [rarity, counts[rarity]] as const);
}

function RelicRow({
  id,
  swap,
}: {
  id: keyof typeof koreanRelics;
  swap?: ReactNode;
}) {
  const { en, t } = useUi();
  const relics = en ? englishRelics : koreanRelics;
  const { name, effect, rarity } = relics[id];
  const rarityKey = rarity as RelicRarity;
  return (
    <li className="relative isolate flex items-center gap-2 py-1 focus-within:z-1 hover:z-1 md:gap-2.5 @max-[17rem]:grid @max-[17rem]:grid-cols-[1fr_auto]">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-px right-0 left-7.5 -z-1 border-y border-[#b99558a6] bg-[linear-gradient(100deg,#13151e_15%,#142331e6_78%,transparent)] [clip-path:polygon(0_12%,8%_0,100%_0,100%_100%,8%_100%,0_88%)] [mask-image:linear-gradient(to_right,black_75%,transparent)] md:left-10 @max-[17rem]:left-0 @max-[17rem]:[clip-path:none]"
      />
      <Image
        width={88}
        height={88}
        unoptimized
        src={relicThumbnail(id)}
        alt=""
        className="w-15 shrink-0 scale-123 md:w-20 @max-[17rem]:w-12 @max-[17rem]:scale-100"
      />
      <div className="min-w-0 flex-1 [overflow-wrap:anywhere] @max-[17rem]:col-span-full @max-[17rem]:row-start-2">
        <h3
          aria-live={swap ? "polite" : undefined}
          aria-atomic={swap ? true : undefined}
          className="text-[1.0625rem] leading-tight font-bold text-[#fff0d6]"
        >
          <Link
            href={`${en ? "/en" : ""}/relics?relic=${id}`}
            title={t("users")}
            className="decoration-[#cfac72aa] underline-offset-4 hover:text-[#ffdc90] hover:underline"
          >
            {name}
          </Link>{" "}
          <span className={`block text-sm ${rarityTextColors[rarityKey]}`}>
            {en ? rarityKey : rarityLabels[rarityKey]}
          </span>
        </h3>
        <p className="text-[0.9375rem] leading-normal whitespace-pre-line text-[#e1d6c4]">
          <GuideText text={effect} preferKeywords />
        </p>
      </div>
      {swap}
    </li>
  );
}

function SwapButton({
  label,
  onClick,
  popup,
  children,
}: {
  label: string;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
  popup?: "dialog";
  children?: ReactNode;
}) {
  const [dismissed, setDismissed] = useState(false);
  const hasPreview = Boolean(children);
  useEffect(() => {
    if (!hasPreview) return;
    function dismiss(event: KeyboardEvent) {
      if (event.key === "Escape") setDismissed(true);
    }
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [hasPreview]);
  return (
    <button
      type="button"
      onPointerEnter={() => setDismissed(false)}
      onFocus={() => setDismissed(false)}
      aria-label={label}
      aria-haspopup={popup}
      onClick={onClick}
      className="group relative flex shrink-0 @max-[17rem]:col-start-2 @max-[17rem]:row-start-1 cursor-pointer flex-col items-center gap-1 rounded-md text-xs font-semibold whitespace-nowrap text-[#ffdc90] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffdc90]"
    >
      <span className="grid size-11 place-items-center rounded-full border border-[#cfac72] bg-linear-to-b from-[#344768] to-[#101828] shadow-[inset_0_0_0_3px_#121927,inset_0_0_0_4px_#cfac7280] group-hover:border-[#ffe5a5] group-hover:brightness-125">
        <svg
          aria-hidden="true"
          className="size-6"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M3 8l6-5v3h8v4H9v3zm18 8-6 5v-3H7v-4h8v-3z" />
        </svg>
      </span>
      {!dismissed && children}
    </button>
  );
}

type RelicId = Build["slots"][number];

function initialSlots(build: Build) {
  const choices = build.choices ?? [];
  return [
    ...build.slots,
    ...choices.flatMap(({ options, pick }) => options.slice(0, pick)),
  ];
}

function ChoiceSlot({
  number,
  id,
  group,
  equipped,
  onChoose,
}: {
  number: number;
  id: Build["slots"][number];
  group: RelicChoice;
  equipped: Build["slots"];
  onChoose: (next: Build["slots"][number]) => void;
}) {
  const { en, t } = useUi();
  const relics = en ? englishRelics : koreanRelics;
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <RelicRow
      id={id}
      swap={
        <>
          <SwapButton
            label={
              en
                ? `Swap ${relics[id].name} in slot ${number}`
                : `${number}번 슬롯 ${relics[id].name} 교체`
            }
            popup="dialog"
            onClick={(event) => {
              const panel = dialog.current;
              if (!panel) return;
              const rect = event.currentTarget.getBoundingClientRect();
              panel.style.setProperty("--anchor-x", rect.left + "px");
              panel.style.setProperty(
                "--anchor-y",
                rect.top + rect.height / 2 + "px",
              );
              panel.showModal();
              panel
                .querySelector<HTMLButtonElement>('[aria-pressed="true"]')
                ?.focus();
            }}
          />
          <Dialog
            ref={dialog}
            title={
              en ? `Swap relic in slot ${number}` : `${number}번 슬롯 유물 교체`
            }
            widthClass="mb-0 w-full max-w-[25rem] rounded-t-2xl md:inset-auto md:top-[clamp(1rem,var(--anchor-y)_-_11rem,100dvh_-_26rem)] md:left-[clamp(1rem,var(--anchor-x)_-_23rem,100vw_-_23rem)] md:m-0 md:w-88 md:rounded-xl"
          >
            <div className="mb-3 text-sm text-copy [overflow-wrap:anywhere]">
              {group.note}
              {group.pick > 1 && (
                <div>{group.repeatable ? t("duplicates") : t("distinct")}</div>
              )}
            </div>
            {group.options.map((option) => {
              const current = option === id;
              const locked =
                !current && !group.repeatable && equipped.includes(option);
              return (
                <button
                  type="button"
                  key={option}
                  aria-pressed={current}
                  disabled={locked}
                  className="flex w-full cursor-pointer items-center gap-2 rounded-md border border-transparent px-2 py-2 text-left text-sm [overflow-wrap:anywhere] hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-[#ffdc90] disabled:cursor-not-allowed disabled:text-muted aria-pressed:border-[#cfac72] aria-pressed:bg-[#cfac721a] aria-pressed:text-[#ffdc90]"
                  onClick={() => {
                    onChoose(option);
                    dialog.current?.close();
                  }}
                >
                  <Image
                    src={relicThumbnail(option)}
                    width={42}
                    height={42}
                    alt=""
                    unoptimized
                  />
                  {relics[option].name}
                  {current && (
                    <Check aria-hidden="true" className="ms-auto size-4 shrink-0" />
                  )}
                  {locked && (
                    <span className="ms-auto text-xs">{t("equipped")}</span>
                  )}
                </button>
              );
            })}
          </Dialog>
        </>
      }
    />
  );
}

function ToggleRelicRow({
  active,
  alternative,
  onChoose,
}: {
  active: RelicId;
  alternative: RelicId;
  onChoose: (next: RelicId) => void;
}) {
  const { en } = useUi();
  const relics = en ? englishRelics : koreanRelics;
  const other = relics[alternative].name;
  return (
    <RelicRow
      id={active}
      swap={
        <SwapButton
          label={en ? `Equip ${other}` : `${other} 장착`}
          onClick={() => onChoose(alternative)}
        >
          <span
            aria-hidden="true"
            className="absolute right-0 bottom-full z-10 hidden w-max max-w-[85vw] items-center whitespace-normal gap-2 rounded-md border border-[#cfac7280] bg-[#101828] px-3 py-2 text-sm shadow-lg group-focus-visible:flex [@media(hover:hover)]:group-hover:flex"
          >
            <Image
              width={40}
              height={40}
              unoptimized
              src={relicThumbnail(alternative)}
              alt=""
            />
            {other}
          </span>
        </SwapButton>
      }
    />
  );
}

const initialBuildCount = 3;

function stageLabel(build: Build) {
  if (/★|Any star|Low star/.test(build.condition))
    return build.condition.split(" / ")[0].replace("★", "");
  if (/^(?:[1-6]성|낮은 성급)/.test(build.condition)) {
    return build.condition.split(" / ")[0];
  }
  return build.condition.startsWith("별 등급 무관") ? "별 등급 무관" : "";
}

function StageComparison({
  builds,
  loadouts,
  index,
  onSelect,
}: {
  builds: readonly Build[];
  loadouts: readonly Build["slots"][];
  index: number;
  onSelect: (index: number) => void;
}) {
  const { en, t } = useUi();
  const relics = en ? englishRelics : koreanRelics;
  const stages = builds
    .flatMap((build, i) =>
      build.stage ? [{ build, stage: build.stage, i }] : [],
    )
    .sort(
      (a, b) =>
        a.stage.star - b.stage.star ||
        Number(Boolean(b.stage.before)) - Number(Boolean(a.stage.before)),
    );
  if (!stages.length || (stages.length === 1 && !builds[index].stage))
    return null;

  return (
    <div className="@container mt-4">
      <dl
        aria-label={t("byStars")}
        className={`grid gap-3 ${stages.length > 1 ? "@min-[36rem]:grid-cols-2" : ""}`}
      >
        {stages.map(({ build, stage, i }) => (
          <div
            key={build.id}
            className={`flex min-w-0 flex-col rounded-md border bg-[#101828]/80 px-4 py-3 [overflow-wrap:anywhere] ${i === index ? "border-ornament" : "border-ornament/35"}`}
          >
            <dt>
              <span className="flex flex-wrap items-center justify-between gap-x-2 text-sm">
                <span className="inline-flex min-h-9 min-w-0 flex-wrap items-center gap-x-1 text-muted">
                  <StarPowerLink star={stage.star} />
                  {stage.before
                    ? t("before")
                    : stages.some(
                        (other) =>
                          other.stage.before && other.stage.star === stage.star,
                      ) && t("after")}
                </span>
                {stages.length > 1 && (
                  <button
                    type="button"
                    aria-pressed={i === index}
                    aria-label={`${stageLabel(build)} ${i === index ? t("current") : t("chooseBuild")}`}
                    onClick={() => onSelect(i)}
                    className="min-h-11 rounded border border-edge px-2 font-semibold text-parchment hover:bg-white/10 aria-pressed:border-transparent aria-pressed:text-accent"
                  >
                    {i === index ? t("active") : t("chooseBuild")}
                  </button>
                )}
              </span>
              <strong className="block text-base leading-snug text-title">
                {[...new Set(loadouts[i])]
                  .map((id) => {
                    const count = loadouts[i].filter(
                      (item) => item === id,
                    ).length;
                    return relics[id].name + (count > 1 ? ` ×${count}` : "");
                  })
                  .join(" / ")}
              </strong>
            </dt>
            <dd className="mt-2 text-[0.9375rem] leading-relaxed text-parchment">
              <GuideText text={stage.reason} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function RelicBuilds({
  links,
  builds,
  cardId,
}: {
  links: ReactNode[];
  builds: readonly Build[];
  cardId: string;
}) {
  const { en, t } = useUi();
  const relics = en ? englishRelics : koreanRelics;
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const visibleBuilds = expanded ? builds : builds.slice(0, initialBuildCount);
  const build = builds[index];
  const listRef = useRef<HTMLDivElement>(null);
  const starChoice = build.choices?.find((group) => group.starGuide);
  const starGuide = starChoice?.starGuide;
  const [loadouts, setLoadouts] = useState(() => builds.map(initialSlots));

  function choose(slot: number, next: RelicId) {
    setLoadouts((current) =>
      current.map((items, i) =>
        i === index ? items.map((id, j) => (j === slot ? next : id)) : items,
      ),
    );
  }
  return (
    <>
      <div
        role="group"
        aria-label={t("builds")}
        className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))] gap-2.5"
      >
        {visibleBuilds.map(({ id, slots, rune, condition, adventures }, i) => {
          const label = adventures?.length || /^10(성|★)/.test(condition)
            ? condition
            : condition.split(" / ")[0];
          const equipped = loadouts[i];
          const summary = summarizeBuildRarities(equipped);
          return (
            <button
              key={id}
              type="button"
              className="game-button flex min-h-16 min-w-0 flex-col items-center justify-center gap-1 px-3 py-3 text-base aria-pressed:border-[#fcd57e] aria-pressed:text-[#ffdc90] aria-pressed:inset-ring aria-pressed:inset-ring-[#fcd57e]"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <span className="sr-only">
                {t("build")} {i + 1}
              </span>
              {label && (
                <span className="text-sm font-semibold text-accent">
                  {label}
                </span>
              )}
              <span className="flex w-full max-w-40 items-center justify-center gap-1.5">
                {equipped.map((relicId, slot) => {
                  const name = relics[relicId].name;
                  const canSwap = slot >= slots.length;
                  return (
                    <span
                      key={slot}
                      title={name}
                      className="relative min-w-0 flex-1"
                    >
                      <Image
                        src={relicThumbnail(relicId)}
                        width={48}
                        height={48}
                        alt={
                          canSwap
                            ? en
                              ? `Swap ${name}`
                              : `${name} 교체 가능`
                            : name
                        }
                        unoptimized
                        className="mx-auto w-full max-w-12"
                      />
                      {canSwap && (
                        <span
                          aria-hidden="true"
                          className="absolute right-0 bottom-0 grid size-5 place-items-center rounded-full border border-ornament bg-[#101828] text-sm leading-none text-accent"
                        >
                          ⇄
                        </span>
                      )}
                    </span>
                  );
                })}
              </span>
              <span className="inline-flex flex-wrap items-center justify-center gap-x-1.5 text-sm font-medium tabular-nums">
                {summary.map(([rarity, count], j) => (
                  <span
                    key={rarity}
                    className="inline-flex items-center gap-1.5"
                  >
                    {j > 0 && (
                      <span aria-hidden="true" className="text-muted">
                        /
                      </span>
                    )}
                    <span className={rarityTextColors[rarity]}>
                      {en ? rarity : shortRarityLabels[rarity]} {count}
                    </span>
                  </span>
                ))}
                {rune && (
                  <span className="inline-flex items-center gap-1.5">
                    {summary.length > 0 && (
                      <span aria-hidden="true" className="text-muted">
                        /
                      </span>
                    )}
                    <span
                      className={
                        rune.required ? "text-[#ffdc90]" : "text-[#c9d8e4]"
                      }
                    >
                      {rune.required ? t("requiredRune") : t("rune")}
                    </span>
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>
      {builds.length > initialBuildCount && (
        <button
          type="button"
          aria-expanded={expanded}
          className="game-button group mt-3 flex min-h-11 w-full items-center justify-center gap-1 px-3 py-2 text-sm font-semibold text-accent"
          onClick={() => {
            if (expanded && index >= initialBuildCount) setIndex(0);
            setExpanded(!expanded);
          }}
        >
          {expanded
            ? t("collapseBuilds")
            : t("moreBuilds", { count: builds.length - initialBuildCount })}
          <ChevronDown aria-hidden="true" className="size-4 shrink-0 group-aria-expanded:rotate-180" />
        </button>
      )}
      <div>
        <span role="status" className="sr-only">
          {loadouts[index].map((id) => relics[id].name).join(" / ")}{" "}
          {t("buildSelected")}
        </span>
        <div
          tabIndex={-1}
          ref={listRef}
          aria-label={t("chosenRelics")}
          role="group"
          className="mt-6 flex items-center focus-visible:outline-2 focus-visible:outline-ornament bg-[radial-gradient(ellipse_at_left,#19394f88,transparent_72%)]"
        >
          <Image
            src={`/lor/cards/${en ? "en/" : ""}${cardId}.webp`}
            width={680}
            height={1024}
            alt=""
            unoptimized
            className="hidden w-[31%] md:block"
          />
          <ul className="@container relative min-w-0 flex-1 md:-ml-10">
            {build.slots.map((id, slot) => (
              <RelicRow key={slot} id={id} />
            ))}
            {build.choices?.flatMap((group, groupIndex, groups) => {
              const start =
                build.slots.length +
                groups
                  .slice(0, groupIndex)
                  .reduce((sum, item) => sum + item.pick, 0);
              const equipped = loadouts[index].slice(start, start + group.pick);
              return equipped.map((id, offset) => {
                const slot = start + offset;
                const key = `${build.id}-${slot}`;
                const onChoose = (next: RelicId) => choose(slot, next);
                if (group.pick === 1 && group.options.length === 2) {
                  const [first, second] = group.options;
                  return (
                    <ToggleRelicRow
                      key={key}
                      active={id}
                      alternative={id === first ? second : first}
                      onChoose={onChoose}
                    />
                  );
                }
                return (
                  <ChoiceSlot
                    key={key}
                    number={slot + 1}
                    id={id}
                    group={group}
                    equipped={equipped}
                    onChoose={onChoose}
                  />
                );
              });
            })}
          </ul>
        </div>
        <StageComparison
          builds={visibleBuilds}
          loadouts={loadouts}
          index={index}
          onSelect={(next) => {
            setIndex(next);
            requestAnimationFrame(() => {
              listRef.current?.focus({ preventScroll: true });
              listRef.current?.scrollIntoView({ block: "start" });
            });
          }}
        />
        {starChoice && starGuide && (
          <div className="@container mt-4">
            <dl className="grid gap-3 @min-[36rem]:grid-cols-2">
              {starChoice.options.map((id, i) => {
                const selected = loadouts[index].includes(id);
                return (
                  <div
                    key={id}
                    className={`min-w-0 rounded-md border bg-[#101828]/80 px-4 pt-2 pb-4 [overflow-wrap:anywhere] ${selected ? "border-ornament" : "border-ornament/35"}`}
                  >
                    <dt>
                      <span className="flex min-h-9 flex-wrap items-center gap-x-1 text-sm text-muted">
                        {i === 0 ? (
                          starGuide.beforeLabel
                        ) : (
                          <>
                            <StarPowerLink star={starGuide.star} /> {t("after")}
                          </>
                        )}
                      </span>
                      <strong className="flex flex-wrap items-center gap-x-2 text-[1.0625rem] text-title">
                        {relics[id].name}
                        {selected && (
                          <span className="text-sm font-medium text-accent">
                            <Check aria-hidden="true" size="1em" className="me-1 inline-block align-middle" />
                            {t("current")}
                          </span>
                        )}
                      </strong>
                    </dt>
                    <dd className="mt-1 text-[0.9375rem] leading-relaxed text-parchment">
                      <GuideText
                        text={i === 0 ? starGuide.before : starGuide.after}
                      />
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        )}
        {build.rune && (
          <div className="mt-5 rounded border border-[#d3af6e44] bg-[#19394f33] px-4 py-3.5">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wide">
              <span className="text-muted">{t("recommendedRune")}</span>
              <span
                className={
                  build.rune.required
                    ? "rounded border border-[#fcd57e66] bg-[#fcd57e18] px-1.5 py-0.5 text-[#ffdc90]"
                    : "rounded border border-[#8eb2cf55] bg-[#19394f66] px-1.5 py-0.5 text-[#c9d8e4]"
                }
              >
                {build.rune.required ? t("required") : t("recommended")}
              </span>
            </div>
            <div className="mt-2.5 flex items-center gap-3">
              <Image
                width={64}
                height={64}
                unoptimized
                src={"/lor/powers/" + build.rune.id + ".webp"}
                alt=""
                className="w-12 shrink-0 md:w-14"
              />
              <div className="min-w-0">
                <h3 className="font-bold text-[#fff0d6]">{build.rune.name}</h3>
                <p className="text-[0.9375rem] leading-normal whitespace-pre-line text-[#e1d6c4]">
                  <GuideText text={build.rune.effect} preferKeywords />
                </p>
              </div>
            </div>
          </div>
        )}
        <p className="mt-5 border-s-2 border-[#c49a56] bg-[#d6ad6610] px-5 py-4">
          {starGuide && (
            <strong className="block text-heading">{t("tips")}</strong>
          )}
          {!starGuide && build.condition && (
            <strong className="block text-[#ffe3ab]">
              <GuideText text={build.condition} />
            </strong>
          )}
          <GuideText text={build.tip} />
        </p>
        {build.adventures?.includes("zoe") && (
          <Link
            href={localPath("/adventures/zoe", en)}
            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
          >
            {en ? "All 10★ Zoe adventure builds" : "10성 조이 모험 조합 전체 보기"}
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        )}
        {links[index]}
      </div>
    </>
  );
}
