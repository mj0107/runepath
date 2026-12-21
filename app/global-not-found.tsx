import RootLayout from "@/app/root-layout";
import NotFoundPage from "@/app/_components/not-found-page";

export const metadata = { title: "페이지를 찾을 수 없습니다 | runepath" };

export default function GlobalNotFound() {
  return (
    <RootLayout lang="ko">
      <NotFoundPage />
    </RootLayout>
  );
}
