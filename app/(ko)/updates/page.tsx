import UpdatesPage from "@/app/updates/updates-page";
import { pageMetadata } from "@/app/site";
import { StructuredData } from "@/app/_components/structured-data";

export const metadata = pageMetadata(
  "/updates",
  "패치노트",
  "runepath 챔피언 공략과 유물 도감에 새로 추가되거나 달라진 내용을 날짜별로 확인하세요.",
);

export default function Page() {
  return (
    <>
      <StructuredData path="/updates" name="패치노트" />
      <UpdatesPage />
    </>
  );
}
