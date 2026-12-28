import { ArrowUpRight } from "lucide-react";
import { ui } from "@/app/translations";
import type { Reference } from "@/content/guides/types";
import { sources } from "@/content/sources";

function englishSourceTitle(title: string, url: string) {
  const star = /\((\d+)성( 이전)?\)$/.exec(title);
  if (title.startsWith("RuneterraRelics"))
    return star
      ? `RuneterraRelics (${star[2] ? "before " : ""}${star[1]}★)`
      : "RuneterraRelics";
  if (title.startsWith("LoR 위키")) return "LoR Wiki";
  return new URL(url).hostname.replace(/^www\./, "");
}

export function References({ ids, en }: { en: boolean; ids: readonly Reference[] }) {
  const t = ui(en);
  const visible = ids
    .map((id) => (typeof id === "string" ? sources[id] : id))
    .filter(({ url }) => !url.includes("dd.b.pvp.net"))
    .map(({ title, url }) => {
      if (url.includes("gall.dcinside.com/"))
        return { url, title: en ? "DCInside" : "디시인사이드" };
      return { url, title: en && /[가-힣]/.test(title) ? englishSourceTitle(title, url) : title };
    });
  if (visible.length === 0) return null;
  return (
    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
      {visible.map(({ url, title }, index) => (
        <a
          key={url}
          className="inline-flex min-h-10 items-center underline decoration-ornament/60 underline-offset-4 hover:text-title"
          href={url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {title}
          {visible.filter((item) => item.title === title).length > 1 &&
            ` ${visible.slice(0, index + 1).filter((item) => item.title === title).length}`}{" "}
          <ArrowUpRight aria-hidden="true" size="1em" className="inline-block shrink-0 align-middle" />
          <span className="sr-only"> {t("newTab")}</span>
        </a>
      ))}
    </div>
  );
}
