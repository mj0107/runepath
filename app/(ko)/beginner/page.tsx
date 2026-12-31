import BeginnerPage from "@/app/beginner/beginner-page";
import { StructuredData } from "@/app/_components/structured-data";
import { pageMetadata, siteOrigin } from "@/app/site";
import { beginnerMeta, beginnerReviewedAt } from "@/content/beginner-guide";

export const metadata = pageMetadata(
  "/beginner",
  beginnerMeta.title.ko,
  beginnerMeta.description.ko,
);

export default function Page() {
  return (
    <>
      <StructuredData
        path="/beginner"
        name={beginnerMeta.title.ko}
        article={{
          headline: metadata.title,
          description: metadata.description,
          dateModified: beginnerReviewedAt,
          image: siteOrigin + metadata.openGraph.images[0].url,
        }}
      />
      <BeginnerPage />
    </>
  );
}
