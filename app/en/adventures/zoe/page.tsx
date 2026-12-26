import AdventurePage from "@/app/adventures/adventure-page";
import { pageMetadata } from "@/app/site";
import { StructuredData } from "@/app/_components/structured-data";

export const metadata = pageMetadata(
  "/adventures/zoe",
  "10★ Zoe Adventure",
  "Find champions by region and compare relic builds and strategies for the 10-star Zoe adventure.",
  true,
);

export default function Page() {
  return (
    <>
      <StructuredData path="/adventures/zoe" name="10★ Zoe Adventure" en />
      <AdventurePage en />
    </>
  );
}
