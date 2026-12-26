import WorldMap from "@/app/adventures/world-map";
import { pageMetadata } from "@/app/site";
import { StructuredData } from "@/app/_components/structured-data";

export const metadata = pageMetadata(
  "/adventures",
  "모험 월드맵",
  "룬테라 월드맵에서 타곤을 선택해 10성 조이 모험의 특별 규칙과 보상, 챔피언 공략을 확인하세요.",
  false,
);

export default function Page() {
  return (
    <>
      <StructuredData path="/adventures" name="모험 월드맵" />
      <WorldMap />
    </>
  );
}
