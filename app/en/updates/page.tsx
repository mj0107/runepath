import UpdatesPage from "@/app/updates/updates-page";
import { pageMetadata } from "@/app/site";
import { StructuredData } from "@/app/_components/structured-data";

export const metadata = pageMetadata(
  "/updates",
  "Patch Notes",
  "See what’s new in the runepath champion guides and relic directory.",
  true,
);

export default function Page() {
  return (
    <>
      <StructuredData path="/updates" name="Patch Notes" en />
      <UpdatesPage en />
    </>
  );
}
