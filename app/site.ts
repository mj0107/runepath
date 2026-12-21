export const siteOrigin = "https://www.runepath.info";
const englishLaunch = "2026-12-21";

export function localizedDate(reviewedAt: string, en: boolean) {
  return en && reviewedAt < englishLaunch ? englishLaunch : reviewedAt;
}

export function localizedUrls(path: string, locale: "ko" | "en" = "ko") {
  const ko = siteOrigin + path;
  const en = siteOrigin + "/en" + (path === "/" ? "" : path);
  const languages = { ko, en, "x-default": en };
  return { canonical: languages[locale], languages };
}

export function pageMetadata(
  path: string,
  subject: string,
  description: string,
  en = false,
  id?: string,
) {
  const alternates = localizedUrls(path, en ? "en" : "ko");
  const image = id
    ? `/og/${en ? "en" : "champions"}/${id}.jpg`
    : en
      ? "/og/en/index.jpg"
      : "/og/index.jpg";
  return {
    title: en
      ? subject + " | Path of Champions | Legends of Runeterra"
      : subject + " | 레전드 오브 룬테라 챔피언의 길 | runepath",
    description,
    alternates,
    openGraph: {
      url: alternates.canonical,
      locale: en ? "en_US" : "ko_KR",

      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: id
            ? subject + " | runepath"
            : en
              ? "runepath | Path of Champions"
              : "Runepath | 챔피언의 길 한국어 팬 가이드",
        },
      ],
    },
  };
}
