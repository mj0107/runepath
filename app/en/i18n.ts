import names from "@/content/glossary/en/champions.json";
import { localizedUrls } from "@/app/site";
export const championNames: Record<string, string> = names;
export function englishMetadata(
  path: string,
  title: string,
  description: string,
  id?: string,
) {
  return {
    title: title + " | Path of Champions | runepath",
    description,
    alternates: localizedUrls(path, "en"),
    openGraph: {
      locale: "en_US",
      images: [
        {
          url: id ? `/og/en/${id}.jpg` : "/og/en/index.jpg",
          width: 1200,
          height: 630,
          alt: `${title} | runepath`,
        },
      ],
    },
  };
}
