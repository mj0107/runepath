import { Suspense } from "react";
import WorldMap from "@/app/adventures/world-map";
import { pageMetadata } from "@/app/site";
import { StructuredData } from "@/app/_components/structured-data";

export const metadata = pageMetadata(
  "/adventures",
  "모험 월드맵",
  "룬테라 월드맵에서 상시 모험 29개의 난이도와 보상, 클리어 조건을 확인하고 획득 여부를 기록하세요.",
  false,
);

export default function Page() {
  return (
    <>
      <StructuredData path="/adventures" name="모험 월드맵" />
      <Suspense
        fallback={
          <div className="catalog-shell grid min-h-dvh place-items-center text-sm text-muted">
            월드맵을 불러오는 중입니다.
          </div>
        }
      >
        <WorldMap />
      </Suspense>
    </>
  );
}
