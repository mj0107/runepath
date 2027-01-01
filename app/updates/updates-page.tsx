import { ArrowRight } from "lucide-react";
import { ChampionChanges } from "@/app/updates/champion-changes";
import { ui } from "@/app/translations";
import Link from "next/link";
import { updates } from "@/content/updates";
import { SiteFooter } from "@/app/_components/site-footer";
import { SiteHeader } from "@/app/_components/site-header";

type ChangeKind = "추가" | "수정" | "삭제";

const changeOrder: ChangeKind[] = ["추가", "수정", "삭제"];
const changeStyles: Record<ChangeKind, string> = {
  추가: "border-emerald-300/30 bg-emerald-300/10 text-emerald-200",
  수정: "border-accent/30 bg-accent/10 text-accent",
  삭제: "border-rose-300/30 bg-rose-300/10 text-rose-200",
};

const changeLabels = {
  ko: { 추가: "추가", 수정: "수정", 삭제: "삭제" },
  en: { 추가: "Added", 수정: "Updated", 삭제: "Removed" },
} as const;

export default function UpdatesPage({ en = false }: { en?: boolean }) {
  const t = ui(en);
  const lang = en ? "en" : "ko";
  return (
    <div className="catalog-shell">
      <a
        href="#main"
        className="sr-only game-button px-4 py-2 text-sm text-title focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50"
      >
        {t("skip")}
      </a>
      <SiteHeader active="updates" />
      <div className="catalog-scroll">
        <main
          id="main"
          className="mx-auto w-full max-w-3xl px-5 py-10 break-keep sm:py-16"
        >
          <h1 className="text-3xl font-bold text-title sm:text-4xl">
            {en ? "Patch notes" : "패치노트"}
          </h1>
          <p className="mt-3 text-muted">
            {en
              ? "What’s new in the guides and relic directory."
              : "runepath의 공략과 도감에서 달라진 내용을 모았어요."}
          </p>
          <ol className="mt-10 ml-1.5 border-l border-ornament/40">
            {updates.map(({ date, sections }) => {
              const counts = sections.reduce(
                (total, section) => {
                  for (const { kind } of section.changes) total[kind] += 1;
                  return total;
                },
                { 추가: 0, 수정: 0, 삭제: 0 },
              );

              return (
                <li key={date} className="relative pb-12 pl-6 last:pb-0 sm:pl-9">
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-px size-3 -translate-x-1/2 rotate-45 border border-highlight bg-[#795930] shadow-[0_0_12px_#efc57855]"
                  />
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <time
                      dateTime={date}
                      className="text-sm font-semibold tracking-wide text-heading"
                    >
                      {date.replaceAll("-", ". ")}
                    </time>
                    <ul
                      aria-label={en ? "Changes by type" : "변경 종류별 건수"}
                      className="flex flex-wrap gap-2"
                    >
                      {changeOrder.map((kind) =>
                        counts[kind] > 0 ? (
                          <li
                            key={kind}
                            className={`inline-flex min-h-7 items-center gap-1.5 rounded border px-2 text-xs font-semibold tabular-nums ${changeStyles[kind]}`}
                          >
                            <span>
                              {changeLabels[lang][kind]} {counts[kind]}{en ? "" : "건"}
                            </span>
                          </li>
                        ) : null,
                      )}
                    </ul>
                  </div>
                  <div className="mt-2 space-y-8">
                    {sections.map(({ title, changes, links, champions }) => (
                      <section key={title[lang]}>
                        <h2 className="text-xl leading-snug font-bold text-parchment sm:text-2xl">
                          {title[lang]}
                        </h2>
                        <ul className="mt-3 space-y-2 leading-7 text-copy">
                          {changes
                            .slice()
                            .sort((a, b) => changeOrder.indexOf(a.kind) - changeOrder.indexOf(b.kind))
                            .map(({ kind, text }, index, sorted) => (
                              <li
                                key={text[lang]}
                                className={index > 0 && sorted[index - 1].kind !== kind
                                  ? "flex items-start gap-3 border-t border-edge/20 pt-3"
                                  : "flex items-start gap-3"}
                              >
                                <strong
                                  className={`mt-0.5 inline-flex min-h-6 shrink-0 items-center rounded border px-2 text-xs font-semibold ${changeStyles[kind]}`}
                                >
                                  {changeLabels[lang][kind]}
                                </strong>
                                <span className="min-w-0 flex-1">{text[lang]}</span>
                              </li>
                            ))}
                        </ul>
                        {champions && (
                          <ChampionChanges
                            rows={champions.map(({ slug, revision, [lang]: loc }) => ({
                              slug,
                              ...loc,
                              revision: revision?.[lang],
                            }))}
                          />
                        )}
                        {links.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {links.map(({ href, label }) => (
                              <Link
                                key={href}
                                href={en ? (href === "/" ? "/en" : `/en${href}`) : href}
                                className="game-button inline-flex min-h-11 items-center gap-2 px-4 text-sm font-semibold text-accent"
                              >
                                {label[lang]} <ArrowRight aria-hidden="true" size="1em" className="inline-block shrink-0 align-middle" />
                              </Link>
                            ))}
                          </div>
                        )}
                      </section>
                    ))}
                  </div>
                </li>
              );
            })}
          </ol>
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
