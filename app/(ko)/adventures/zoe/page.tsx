import AdventurePage from "@/app/adventures/adventure-page";
import { pageMetadata } from "@/app/site";
import { StructuredData } from "@/app/_components/structured-data";

export const metadata = pageMetadata(
  "/adventures/zoe",
  "10성 조이 모험",
  "지역별로 챔피언을 골라 10성 조이 모험에 쓸 유물 조합과 운영법을 확인하세요.",
  false,
);

export default function Page() {
  return (
    <>
      <StructuredData path="/adventures/zoe" name="10성 조이 모험" />
      <AdventurePage />
    </>
  );
}
