import RootLayout from "@/app/root-layout";
import { siteOrigin } from "@/app/site";
export const metadata = {
  metadataBase: new URL(siteOrigin),
  icons: { icon: "/runepath.svg" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="ko">{children}</RootLayout>;
}
