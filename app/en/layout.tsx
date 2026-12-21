import RootLayout from "@/app/root-layout";
import { siteOrigin } from "@/app/site";
import { EnglishProvider } from "@/app/_components/locale";
export const metadata = {
  metadataBase: new URL(siteOrigin),
  icons: { icon: "/runepath.svg" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <RootLayout lang="en">
      <EnglishProvider>{children}</EnglishProvider>
    </RootLayout>
  );
}
