import RelicsPage from "@/app/_components/relics-page";
import { pageMetadata } from "@/app/site";
import { StructuredData } from "@/app/_components/structured-data";

export const metadata = pageMetadata(
  "/relics",
  "유물 도감",
  "챔피언의 길 유물별 추천 챔피언과 추천 유물 조합을 찾아보세요.",
);

export default function Page() {
  return (
    <>
      <StructuredData path="/relics" name="유물 도감" />
      <RelicsPage />
    </>
  );
}
