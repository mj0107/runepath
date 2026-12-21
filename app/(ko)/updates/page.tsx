import { pageTitle, localizedUrls } from "@/app/site";
import UpdatesPage from "@/app/updates/updates-page";
export const metadata = {
  title: pageTitle("패치노트"),
  alternates: localizedUrls("/updates"),
  description:
    "runepath 챔피언 공략과 유물 도감에 새로 추가되거나 달라진 내용을 날짜별로 확인하세요.",
};

export default function Page() {
  return <UpdatesPage />;
}
