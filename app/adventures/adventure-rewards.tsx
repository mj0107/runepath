"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, Trophy } from "lucide-react";
import { Dialog } from "@/app/_components/dialog";
import { resourceIcons } from "@/app/resource-icons";
import { regionName } from "@/app/ui";
import { zoeRewards } from "@/content/adventures/zoe-rewards";

export function AdventureRewards({ en }: { en: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-3 text-sm text-parchment">
        <span className="flex items-center gap-2">
          <Image
            src={resourceIcons.vessels.Nova_Crystal_Vessel}
            width={30}
            height={30}
            alt=""
            unoptimized
          />
          {en
            ? "First clear / Targon Nova Crystal Vessel"
            : "첫 보상 / 타곤 노바 수정 용기"}
        </span>
        <button
          type="button"
          aria-haspopup="dialog"
          className="min-h-10 font-semibold text-accent underline underline-offset-4 hover:text-title"
          onClick={() => dialog.current?.showModal()}
        >
          {en ? "View all rewards" : "전체 보상 보기"}
        </button>
      </div>
      <Dialog
        ref={dialog}
        title={en ? "Zoe clear rewards" : "조이 모험 클리어 보상"}
        widthClass="w-[min(94vw,540px)] @container/rewards [overflow-wrap:anywhere]"
      >
        <p className="text-sm leading-relaxed text-parchment">
          {en
            ? "Each champion with a full constellation has a reward slot. Your first win with each one earns the next reward. The region shown belongs to the reward."
            : "6성까지 성장할 수 있는 챔피언마다 첫 승리 시 다음 보상을 받습니다. 보상에 표시된 지역과 다른 지역의 챔피언으로도 도전할 수 있습니다."}
        </p>
        <div className="my-3 flex flex-wrap items-center gap-2 text-sm font-bold text-heading">
          <Image
            src={resourceIcons.progression.Legend_Points}
            width={22}
            height={26}
            alt=""
            unoptimized
          />
          {en
            ? "Each reward includes 10,000 Legend Points"
            : "매 단계 전설 포인트 10,000 추가 지급"}
        </div>
        <a
          className="inline-flex min-h-9 items-center gap-1 text-sm text-accent underline underline-offset-4 hover:text-title"
          href="https://wiki.leagueoflegends.com/en-us/LoR%3ANightmare_Adventures/With_Friends_Like_These...#Rewards"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{en ? "LoR Wiki reward table" : "LoR 위키 보상표"}</span>
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </a>
        <ol className="mt-4 divide-y divide-ornament/35 border-y border-ornament/50 text-sm">
          {zoeRewards.map((step, index) => (
            <li key={index}>
              <details className="group">
                <summary className="flex min-h-12 cursor-pointer list-none flex-wrap items-center gap-2 py-1.5 text-parchment hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
                  <span className="w-10 shrink-0 text-center font-bold text-accent tabular-nums @max-[16rem]/rewards:w-auto">
                    {index + 1}
                    {index === zoeRewards.length - 1 ? "+" : en ? "" : "회"}
                  </span>
                  {step.items.length === 1 ? (
                    (() => {
                      const item = step.items[0];
                      return (
                        <>
                          {item.icon ? (
                            <Image
                              className="size-8 shrink-0 object-contain @max-[16rem]/rewards:size-5"
                              src={item.icon}
                              alt=""
                              width={32}
                              height={32}
                              unoptimized
                            />
                          ) : (
                            <Trophy
                              aria-hidden="true"
                              className="size-8 shrink-0 p-1 text-accent @max-[16rem]/rewards:size-5"
                            />
                          )}
                          <span className="min-w-0 grow">
                            {item.region && (
                              <span className="block text-xs text-muted">
                                {en ? regionName(item.region) : item.region}
                              </span>
                            )}
                            <span>{en ? item.en : item.ko}</span>
                            {index === zoeRewards.length - 1 && (
                              <span className="ms-1.5 inline-block rounded-[2px] border border-status-info-border/60 bg-status-info-bg px-1 py-0.5 text-[0.6875rem] leading-tight font-semibold text-status-info-text">
                                {en ? "Repeatable" : "반복"}
                              </span>
                            )}
                          </span>
                          {item.kind !== "title" && (
                            <span className="shrink-0 font-bold tabular-nums">
                              ×{item.amount}
                            </span>
                          )}
                        </>
                      );
                    })()
                  ) : (
                    <span className="flex min-w-0 grow flex-col gap-1.5">
                      {step.items.map((item, itemIdx) => (
                        <span
                          key={itemIdx}
                          className="flex min-w-0 items-center gap-2 @max-[16rem]/rewards:flex-wrap"
                        >
                          {item.icon ? (
                            <Image
                              className="size-8 shrink-0 object-contain @max-[16rem]/rewards:size-5"
                              src={item.icon}
                              alt=""
                              width={32}
                              height={32}
                              unoptimized
                            />
                          ) : (
                            <Trophy
                              aria-hidden="true"
                              className="size-8 shrink-0 p-1 text-accent @max-[16rem]/rewards:size-5"
                            />
                          )}
                          <span className="min-w-0 grow">
                            {item.region && (
                              <span className="block text-xs text-muted">
                                {en ? regionName(item.region) : item.region}
                              </span>
                            )}
                            {en ? item.en : item.ko}
                          </span>
                          {item.kind !== "title" && (
                            <span className="shrink-0 font-bold tabular-nums">
                              ×{item.amount}
                            </span>
                          )}
                        </span>
                      ))}
                    </span>
                  )}
                  <ChevronDown
                    aria-hidden="true"
                    className="ms-auto size-4 shrink-0 text-accent transition-transform group-open:rotate-180"
                  />
                </summary>
                {step.items.length === 1 ? (
                  <p className="pb-3 ps-12 leading-relaxed text-parchment @max-[16rem]/rewards:ps-0">
                    {en ? step.items[0].enTip : step.items[0].koTip}
                  </p>
                ) : (
                  <div className="space-y-2 pb-3 ps-12 leading-relaxed text-parchment @max-[16rem]/rewards:ps-0">
                    {step.items.map((item, itemIdx) => (
                      <p key={itemIdx}>
                        <strong className="block text-xs font-semibold text-heading">
                          {en ? item.en : item.ko}
                        </strong>
                        {en ? item.enTip : item.koTip}
                      </p>
                    ))}
                  </div>
                )}
              </details>
            </li>
          ))}
        </ol>
      </Dialog>
    </>
  );
}
