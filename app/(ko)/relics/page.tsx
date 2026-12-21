import RelicsPage from "@/app/_components/relics-page";
import { localizedUrls, pageTitle } from "@/app/site";
export const metadata = {
  alternates: localizedUrls("/relics"),
  title: pageTitle("유물 도감"),
  description: "챔피언의 길 유물별 추천 챔피언과 추천 유물 조합을 찾아보세요.",
};

export default function Page() {
  return <RelicsPage />;
}
