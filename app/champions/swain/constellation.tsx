"use client";
import Image from "next/image";
import { useState } from "react";
import { powers } from "./data";

// 위키 원본의 왼쪽 아래가 좌표 원점이다. 별이 모여 있는 영역만 보여 준다.
const positions = [
  [1189, 295],
  [1287, 356],
  [1336, 425],
  [1259, 552],
  [1126, 750],
  [1545, 873],
  [1427, 491],
  [1605, 439],
  [1362, 870],
  [1348, 653],
  [1110, 460],
  [1623, 724],
  [1689, 604],
  [1194, 905],
  [1025, 632],
];
const bonus = [
  ["넥서스와 골드", "넥서스 체력이 10, 시작 골드가 100 증가합니다."],
  [
    "지원 챔피언",
    "지원 챔피언이 집중의 수정을 얻습니다. 주문을 사용할 때마다 +1|+1을 얻습니다.",
  ],
  ["성난 화염불꽃", "유목민의 메달로 비용이 2 감소합니다."],
  ["모험 중 얻은 주문", "불점술의 반향이 붙어 적 넥서스에 피해를 3 입힙니다."],
  ["발끝 회전", "요들 차원문으로 내 덱과 지역이 같은 카드 하나를 시현합니다."],
  ["지원 카드", "지원 카드가 아이템을 하나 더 얻습니다."],
  [
    "보상 확률",
    "서사급 아이템과 능력의 등장 확률이 5%, 전설급 능력의 등장 확률이 1% 증가합니다.",
  ],
  ["녹서스 시작 골드", "녹서스 챔피언의 시작 골드가 50 증가합니다."],
  ["녹서스 경험치", "녹서스 챔피언이 경험치를 100% 더 얻습니다."],
];
const stars = [...powers.map(([, name, effect]) => [name, effect]), ...bonus];

export function Constellation() {
  const [selected, select] = useState(0);
  return (
    <div className="grid items-center gap-5 md:grid-cols-[1.2fr_1fr]">
      <div className="relative aspect-square overflow-hidden border border-[#af8b544d] bg-[radial-gradient(ellipse_at_bottom,#51132c,#170f21_75%)]">
        <Image
          src="/lor/constellations/swain.png"
          alt=""
          unoptimized
          width={2048}
          height={1024}
          className="absolute top-[-6.75%] left-[-120%] w-[256%] max-w-none opacity-80"
        />
        {positions.map(([x, y], i) => (
          <button
            key={i}
            style={{ left: (x - 960) / 8 + "%", top: (970 - y) / 8 + "%" }}
            aria-label={(i < 6 ? i + 1 + "성 " : "") + stars[i][0]}
            aria-pressed={i === selected}
            onClick={() => select(i)}
            className="group absolute grid size-[9%] min-h-6 min-w-6 -translate-1/2 place-items-center rounded-full"
          >
            {i < 6 ? (
              <span className="grid size-full place-items-center rounded-full border border-[#ffdc86] bg-[#251621] text-sm font-bold text-[#ffdf94] shadow-[0_0_12px_#ffc456] group-aria-pressed:bg-[#ffda86] group-aria-pressed:text-black group-aria-pressed:ring-2 group-aria-pressed:ring-white">
                {i + 1}
              </span>
            ) : (
              <span
                className={`size-1/3 rotate-45 border border-white shadow-[0_0_12px_white] group-aria-pressed:outline-2 group-aria-pressed:outline-offset-4 group-aria-pressed:outline-white ${i > 10 ? "bg-sky-300" : "bg-amber-200"}`}
              />
            )}
          </button>
        ))}
      </div>
      <div>
        <p className="mb-4 text-sm text-[#c7bdaf]">
          별을 선택하면 해당 능력을 확인할 수 있습니다.
        </p>
        <div className="grid grid-cols-6 gap-1">
          {powers.map(([id, name], i) => (
            <button
              key={id}
              onClick={() => select(i)}
              aria-pressed={selected === i}
              aria-label={name + " 효과"}
              className="border-b-2 border-transparent pb-2 text-xs text-[#c3b9af] aria-pressed:border-[#ffcd72] aria-pressed:text-[#ffcd72]"
            >
              <Image
                src={"/lor/powers/" + id + ".png"}
                alt=""
                unoptimized
                width={54}
                height={54}
                className="mx-auto mb-1"
              />
              {i + 1}성
            </button>
          ))}
        </div>
        <div aria-live="polite" className="mt-5 min-h-36">
          <p className="text-sm text-[#d6ad66]">
            {selected < 6
              ? selected + 1 + "성 능력"
              : selected < 11
                ? "추가 별"
                : "천체 보너스"}
          </p>
          <h3 className="mt-1 text-xl font-bold text-[#ffe2aa]">
            {stars[selected][0]}
          </h3>
          <p className="mt-3">{stars[selected][1]}</p>
        </div>
      </div>
    </div>
  );
}
