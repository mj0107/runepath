import { ChampionChanges } from "@/app/updates/champion-changes";
import { ui } from "@/app/translations";
import Link from "next/link";
import { updates as korean } from "@/content/updates";
import { englishUpdates } from "@/content/updates.en";
import { SiteFooter } from "@/app/_components/site-footer";
import { SiteHeader } from "@/app/_components/site-header";

const changeOrder = ["추가", "수정", "삭제"];

export default function UpdatesPage({ en = false }: { en?: boolean }) {
  const t = ui(en);
  const updates = en ? englishUpdates : korean;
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
            {updates.map(({ date, title, changes, links, champions }) => (
              <li key={date} className="relative pb-10 pl-6 last:pb-0 sm:pl-9">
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
                <h2 className="mt-2 text-xl leading-snug font-bold text-parchment sm:text-2xl">
                  {title}
                </h2>
                <ul className="mt-4 space-y-2 leading-7 text-copy">
                  {changes
                    .slice()
                    .sort((a, b) => changeOrder.indexOf(a.kind) - changeOrder.indexOf(b.kind))
                    .map(({ kind, text }, index, sorted) => (
                      <li
                        key={text}
                        className={index > 0 && sorted[index - 1].kind !== kind
                          ? "flex gap-3 pt-2"
                          : "flex gap-3"}
                      >
                        <strong
                          className={
                            kind === "추가"
                              ? "text-emerald-200"
                              : kind === "수정"
                                ? "text-accent"
                                : "text-rose-200"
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
                        <span className="flex-1">{text}</span>
                      </li>
                    ))}
                </ul>
                {champions && <ChampionChanges rows={champions} />}
                <div className="mt-4 flex flex-wrap gap-2">
                  {links.map(({ href, label }) => (
                    <Link
                      key={href}
                      href={href}
                      className="game-button inline-flex min-h-11 items-center gap-2 px-4 text-sm font-semibold text-accent"
                    >
                      {label} <span aria-hidden="true">→</span>
                    </Link>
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
