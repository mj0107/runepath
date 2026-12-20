import { Analytics } from "@vercel/analytics/next";
import { Cinzel, IBM_Plex_Sans_KR } from "next/font/google";
import { pageTitle, siteOrigin } from "./site";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-cinzel",
  display: "swap",
});

const ibmPlexSansKr = IBM_Plex_Sans_KR({
  preload: false,
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans-kr",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteOrigin),
  title: pageTitle("챔피언 공략 목록"),
  icons: { icon: "/runepath.svg" },
  description:
    "챔피언의 길 한국어 팬 가이드. 이름과 지역으로 챔피언 공략을 찾아보세요.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ko"
      data-scroll-behavior="smooth"
      className={`${cinzel.variable} ${ibmPlexSansKr.variable}`}
    >
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
