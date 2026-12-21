import Home from "@/app/_components/home-page";
import { pageMetadata } from "@/app/site";
import { StructuredData } from "@/app/_components/structured-data";

export const metadata = pageMetadata(
  "/",
  "챔피언 공략 목록",
  "챔피언의 길에서 플레이할 챔피언을 이름, 지역, 난이도로 찾아보세요. 챔피언별 첫 손패와 추천 유물 조합, 능력, 별자리 효과를 정리했습니다.",
);

export default function Page() {
  return (
    <>
      <StructuredData path="/" name="챔피언 공략 목록" />
      <Home />
    </>
  );
}
