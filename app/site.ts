export const siteOrigin = "https://www.runepath.info";

export function pageTitle(subject: string) {
  return `${subject} | 레전드 오브 룬테라 챔피언의 길 | runepath`;
}

export function localizedUrls(path: string, locale: "ko" | "en" = "ko") {
  const languages = { ko: path, en: path === "/" ? "/en" : "/en" + path };
  return { canonical: languages[locale], languages };
}
