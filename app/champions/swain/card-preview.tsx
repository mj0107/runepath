"use client";
import Image from "next/image";
import { useState } from "react";
import { relics } from "./data";

export function CardPreview() {
  const [upgraded, setUpgraded] = useState(false);
  return (
    <figure className="mx-auto w-full max-w-[272px]">
      <div className="relative me-5">
        <Image
          src={upgraded ? "/lor/cards/02NX007T2.png" : "/lor/cards/02NX007.png"}
          width={680}
          height={1024}
          unoptimized
          loading="eager"
          className="w-full drop-shadow-[0_14px_24px_#0009]"
          alt={
            upgraded
              ? "레벨 업한 스웨인. 비용 5, 공격력 4, 체력 7. 압도와 공포. 적 넥서스에 비전투 피해를 주면 뒷줄의 최강인 적을 기절시킵니다. 넥서스 타격 시 모든 적과 적 넥서스에 피해 3."
              : "스웨인. 비용 5, 공격력 3, 체력 6. 공포. 넥서스 타격 시 적 넥서스에 피해 3. 비전투 피해를 14 이상 입히면 레벨 업합니다."
          }
        />
        <div className="absolute top-[18%] -end-[10%] grid gap-1">
          {relics.slice(0, 3).map(([id, name]) => (
            <a
              key={id}
              href="#relics"
              title={name}
              aria-label={name + " 추천 조합 보기"}
            >
              <Image
                src={"/lor/relics/" + id + ".png"}
                alt=""
                width={62}
                height={62}
                unoptimized
                className="drop-shadow-lg"
              />
            </a>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 flex justify-center gap-1.5 text-sm">
        {["기본 카드", "레벨 업"].map((label, i) => (
          <button
            key={label}
            aria-pressed={upgraded === Boolean(i)}
            onClick={() => setUpgraded(Boolean(i))}
            className="min-h-10 flex-1 border-b border-[#83745566] text-[#bdb7af] aria-pressed:border-[#ffd483] aria-pressed:bg-linear-to-t aria-pressed:from-[#dba55122] aria-pressed:text-[#ffda91]"
          >
            {label}
          </button>
        ))}
      </figcaption>
    </figure>
  );
}
