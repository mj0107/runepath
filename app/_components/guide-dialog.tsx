import type { Ref } from "react";
import { guideUrl, type Champion } from "../catalog";
import { Dialog } from "./dialog";

type Props = { ref: Ref<HTMLDialogElement>; champion: Champion | null };
export function GuideDialog({ ref, champion }: Props) {
  return (
    <Dialog ref={ref} title={champion?.name ?? "공략 안내"}>
      {champion && (
        <div className="space-y-4 leading-relaxed break-keep">
          {champion.releasePatch && (
            <p>패치 {champion.releasePatch}에서 챔피언의 길에 합류했습니다.</p>
          )}
          <p>
            대표 공략은 준비 중입니다.{" "}
            {champion.post
              ? "디시인사이드의 " + champion.region + " 지역 공략을"
              : "영문 위키의 챔피언의 길 정보를"}{" "}
            새 탭에서 확인할 수 있습니다.
          </p>
          <a
            className="game-button block p-3"
            href={guideUrl(champion)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {champion.post ? "공략 원문 보기" : "위키 보기"}{" "}
            <span aria-hidden="true">↗</span>
            <span className="sr-only"> (새 탭)</span>
          </a>
        </div>
      )}
    </Dialog>
  );
}
