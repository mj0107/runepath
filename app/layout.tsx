import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata = {
  title: "챔피언 목록 | runepath",
  icons: { icon: "/runepath.svg" },
  description:
    "챔피언의 길 한국어 팬 가이드. 이름과 지역으로 챔피언 공략을 찾아보세요.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
