import { ChampionChanges } from "./champion-changes";
import Link from "next/link";
import { updates } from "@/content/updates";
import { SiteFooter } from "../_components/site-footer";
import { SiteHeader } from "../_components/site-header";
import { pageTitle } from "../site";

export const metadata = {
  title: pageTitle("업데이트 내역"),
  alternates: { canonical: "/updates" },
  description: "runepath 챔피언 공략과 유물 도감에 새로 추가되거나 달라진 내용을 날짜별로 확인하세요.",
};

export default function UpdatesPage() {
  return (
    <div className="catalog-shell">
      <SiteHeader active="updates" />
      <div className="catalog-scroll">
        <main className="mx-auto w-full max-w-3xl px-5 py-10 break-keep sm:py-16">
          <h1 className="text-3xl font-bold text-title sm:text-4xl">업데이트 내역</h1>
          <p className="mt-3 text-muted">runepath의 공략과 도감에서 달라진 내용을 모았어요.</p>
          <ol className="mt-10 ml-1.5 border-l border-ornament/40">
            {updates.map(({ date, title, changes, links, champions }) => (
              <li key={date} className="relative pb-10 pl-6 last:pb-0 sm:pl-9">
                <span aria-hidden="true" className="absolute top-1.5 -left-px size-3 -translate-x-1/2 rotate-45 border border-highlight bg-[#795930] shadow-[0_0_12px_#efc57855]" />
                <time dateTime={date} className="text-sm font-semibold tracking-wide text-heading">
                  {date.replaceAll("-", ". ")}
                </time>
                <h2 className="mt-2 text-xl leading-snug font-bold text-parchment sm:text-2xl">{title}</h2>
                <ul className="mt-4 space-y-2 leading-7 text-copy">
                  {changes.map(({ kind, text }) => (
                    <li key={text} className="flex gap-3">
                      <strong className={kind === "추가" ? "text-emerald-200" : kind === "수정" ? "text-accent" : "text-rose-200"}>{kind}</strong>
                      <span className="flex-1">{text}</span>
                    </li>
                  ))}
                </ul>
                {champions && <ChampionChanges rows={champions} />}
                <div className="mt-4 flex flex-wrap gap-2">
                  {links.map(({ href, label }) => (
                    <Link key={href} href={href} className="game-button inline-flex min-h-11 items-center gap-2 px-4 text-sm font-semibold text-accent">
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
