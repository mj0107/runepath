import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Cinzel, IBM_Plex_Sans_KR } from "next/font/google";

import "@/app/globals.css";
import { LocaleProvider } from "./_components/locale";
import ko from "@/messages/ko.json";
import en from "@/messages/en.json";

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

export default function RootLayout({
  children,
  lang,
}: {
  lang: "ko" | "en";
  children: React.ReactNode;
}) {
  return (
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      className={`${cinzel.variable} ${ibmPlexSansKr.variable}`}
    >
      <body>
        <LocaleProvider locale={lang} messages={lang === "en" ? en : ko}>
          {children}
        </LocaleProvider>
        {process.env.RUNEPATH_STANDALONE !== "1" && <Analytics />}
        {process.env.RUNEPATH_STANDALONE !== "1" && <SpeedInsights />}
      </body>
    </html>
  );
}
