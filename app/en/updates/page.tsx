import UpdatesPage from "@/app/updates/updates-page";
import { englishMetadata } from "../i18n";
export const metadata = englishMetadata(
  "/updates",
  "Patch notes",
  "See what’s new in the Runepath champion guides and relic directory.",
);
export default function Page() {
  return <UpdatesPage en />;
}
