import RootLayout from "@/app/root-layout";
import { pageTitle, siteOrigin } from "@/app/site";
export const metadata = {
  metadataBase: new URL(siteOrigin),
  title: pageTitle("챔피언 공략 목록"),
  icons: { icon: "/runepath.svg" },
  description:
    "챔피언의 길 한국어 팬 가이드. 이름과 지역으로 챔피언 공략을 찾아보세요.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="ko">{children}</RootLayout>;
}
