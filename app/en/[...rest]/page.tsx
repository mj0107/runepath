import { notFound } from "next/navigation";

export const metadata = { title: "Page not found | runepath" };

export default function Page() {
  notFound();
}
