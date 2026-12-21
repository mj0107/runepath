import { localizedUrls, siteOrigin } from "@/app/site";

export function StructuredData({
  path,
  name,
  en = false,
  article,
}: {
  path: string;
  name: string;
  en?: boolean;
  article?: {
    headline: string;
    description: string;
    dateModified: string;
    image: string;
  };
}) {
  const inLanguage = en ? "en" : "ko";
  const home = localizedUrls("/", inLanguage).canonical;
  const url = localizedUrls(path, inLanguage).canonical;
  const data =
    path === "/"
      ? [
          {
            "@type": "WebSite",
            name: "runepath",
            url: siteOrigin + "/",
            inLanguage: ["ko", "en"],
          },
        ]
      : [
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: en ? "Champions" : "챔피언 목록",
                item: home,
              },
              { "@type": "ListItem", position: 2, name, item: url },
            ],
          },
          ...(article
            ? [
                {
                  "@type": "Article",
                  ...article,
                  inLanguage,
                  mainEntityOfPage: url,
                  author: {
                    "@type": "Organization",
                    name: "runepath",
                    url: siteOrigin + "/",
                  },
                },
              ]
            : []),
        ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": data,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
