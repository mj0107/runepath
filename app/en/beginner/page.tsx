import BeginnerPage from "@/app/beginner/beginner-page";
import { StructuredData } from "@/app/_components/structured-data";
import { pageMetadata, siteOrigin } from "@/app/site";
import { beginnerMeta, beginnerReviewedAt } from "@/content/beginner-guide";

export const metadata = pageMetadata(
  "/beginner",
  beginnerMeta.title.en,
  beginnerMeta.description.en,
  true,
);

export default function Page() {
  return (
    <>
      <StructuredData
        path="/beginner"
        name={beginnerMeta.title.en}
        en
        article={{
          headline: metadata.title,
          description: metadata.description,
          dateModified: beginnerReviewedAt,
          image: siteOrigin + metadata.openGraph.images[0].url,
        }}
      />
      <BeginnerPage en />
    </>
  );
}
