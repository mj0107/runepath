import type { Ref } from "react";
import { guideUrl, type Champion } from "../catalog";
import { Dialog } from "./dialog";

type Props = { ref: Ref<HTMLDialogElement>; champion: Champion | null };
export function GuideDialog({ ref, champion }: Props) {
  return (
    <Dialog ref={ref} title={champion?.name ?? "공략 안내"}>
      {champion && (
        <div className="space-y-4 leading-relaxed break-keep">
          {champion.id === "98RU004" && (
            <p>
              공포 선사로 적 덱을 줄이고 악몽에 심어 둔 아군을 전개하세요.
              초반에는 방어할 유닛을 먼저 확보하세요.
            </p>
          )}
          {champion.releasePatch && (
            <p>패치 {champion.releasePatch}에서 챔피언의 길에 합류했습니다.</p>
          )}
          <p>
            대표 공략은 준비 중입니다.{" "}
            {champion.post
              ? "디시인사이드의 " + champion.region + " 지역 공략을"
              : "영문 위키의 챔피언의 길 정보를"}{" "}
            새 탭에서 엽니다.
          </p>
          <a
            className="game-button block p-3"
            href={guideUrl(champion)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {champion.post ? "공략 원문 보기" : "위키 보기"} ↗
          </a>
        </div>
      )}
    </Dialog>
  );
}
