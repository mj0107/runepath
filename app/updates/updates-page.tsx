import { ArrowRight } from "lucide-react";
import { ChampionChanges } from "@/app/updates/champion-changes";
import { ui } from "@/app/translations";
import Link from "next/link";
import { updates } from "@/content/updates";
import { SiteFooter } from "@/app/_components/site-footer";
import { SiteHeader } from "@/app/_components/site-header";

const changeOrder = ["추가", "수정", "삭제"];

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
            {updates.map(({ date, sections }) => (
              <li key={date} className="relative pb-12 pl-6 last:pb-0 sm:pl-9">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-px size-3 -translate-x-1/2 rotate-45 border border-highlight bg-[#795930] shadow-[0_0_12px_#efc57855]"
                />
                <time
                  dateTime={date}
                  className="text-sm font-semibold tracking-wide text-heading"
                >
                  {date.replaceAll("-", ". ")}
                </time>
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
                                ? "flex gap-3 pt-2"
                                : "flex gap-3"}
                            >
                              <strong
                                className={
                                  kind === "추가"
                                    ? "shrink-0 text-emerald-200"
                                    : kind === "수정"
                                      ? "shrink-0 text-accent"
                                      : "shrink-0 text-rose-200"
                                }
                              >
                                {en
                                  ? kind === "추가"
                                    ? "Added"
                                    : kind === "수정"
                                      ? "Updated"
                                      : "Removed"
                                  : kind}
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
            ))}
          </ol>
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
