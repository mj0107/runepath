import Home from "@/app/_components/home-page";
import { localizedUrls } from "@/app/site";
export const metadata = { alternates: localizedUrls("/") };

export default function Page() {
  return <Home />;
}
