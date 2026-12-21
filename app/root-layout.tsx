import { Analytics } from "@vercel/analytics/next";
import { Cinzel, IBM_Plex_Sans_KR } from "next/font/google";

import "@/app/globals.css";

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
        {children}
        <Analytics />
      </body>
    </html>
  );
}
