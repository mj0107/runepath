"use client";
import { useUi } from "@/app/_components/locale";

import Link from "next/link";
import { useState } from "react";
import type { updates } from "@/content/updates";

type Rows = NonNullable<
  (typeof updates)[number]["sections"][number]["champions"]
>;

export function ChampionChanges({ rows }: { rows: Rows }) {
  const { en, t } = useUi();
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const search = query.replaceAll(" ", "").toLowerCase();
  const matches = rows.filter(({ name }) =>
    name.replaceAll(" ", "").toLowerCase().includes(search),
  );
  const visible =
    expanded || search ? matches : matches.filter((row) => row.revision);

  return (
    <section className="mt-6 rounded border border-edge/40 bg-[#0a1422aa] px-4 py-3 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-2 py-2">
        <h3 className="font-semibold text-title">{t("changes")}</h3>
        <input
          type="search"
          aria-label={t("findChampion")}
          placeholder={t("findChampion")}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="min-h-11 w-full rounded border border-edge/60 bg-black/20 px-3 placeholder:text-muted sm:w-56"
        />
      </div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-sm">
        <p role="status" className="text-muted">
          {search
            ? matches.length
              ? en
                ? `${matches.length} matches`
                : `검색 결과 ${matches.length}명`
              : t("noChampions")
            : expanded
              ? en
                ? `${rows.length} champions`
                : `전체 챔피언 ${rows.length}명`
              : en
                ? `${visible.length} revised guides`
                : `수정 내역이 있는 챔피언 ${visible.length}명`}
        </p>
        {!search && (
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((open) => !open)}
            className="min-h-11 w-full rounded border border-edge/60 px-3 text-accent hover:border-highlight hover:text-title sm:w-auto"
          >
            {expanded
              ? t("showRevisions")
              : en
                ? `Show all ${rows.length} champions`
                : `챔피언 ${rows.length}명 모두 보기`}
          </button>
        )}
      </div>
      {visible.map(({ name, slug, core, others, revision }) => (
        <details key={slug} className="group border-t border-edge/30">
          <summary className="flex min-h-14 cursor-pointer list-none items-center gap-2 text-sm hover:text-title [&::-webkit-details-marker]:hidden">
            <strong className="mr-auto text-base text-parchment">{name}</strong>
            <span className="text-emerald-200">
              {t("added")} {core.length + others.length}
              {t("count")}
            </span>
            {revision && <span className="text-accent">{t("changed")}</span>}
            <span
              aria-hidden="true"
              className="ml-1 text-lg group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="space-y-2 pb-4 leading-7 text-copy">
            <h4 className="font-semibold text-emerald-200">
              {t("addedPowers")}
            </h4>
            <p>
              <strong className="text-title">{t("core")}</strong>{" "}
              {core.join(" / ")}
            </p>
            {others.length > 0 && (
              <p>
                <strong>{t("picks")}</strong> {others.join(" / ")}
              </p>
            )}
            {revision && (
              <>
                <h4 className="pt-2 font-semibold text-accent">
                  {t("powerNotes")}
                </h4>
                <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2">
                  <dt className="text-muted">{t("previous")}</dt>
                  <dd className="whitespace-pre-wrap [overflow-wrap:anywhere]">
                    {revision.map((part, index) =>
                      typeof part === "string"
                        ? part
                        : part.before && (
                            <del
                              key={index}
                              className="rounded-sm bg-rose-400/20 text-rose-200 line-through"
                            >
                              {part.before}
                            </del>
                          ),
                    )}
                  </dd>
                  <dt className="text-title">{t("next")}</dt>
                  <dd className="whitespace-pre-wrap [overflow-wrap:anywhere]">
                    {revision.map((part, index) =>
                      typeof part === "string"
                        ? part
                        : part.after && (
                            <ins
                              key={index}
                              className="rounded-sm bg-emerald-400/20 text-emerald-200 font-semibold underline underline-offset-4"
                            >
                              {part.after}
                            </ins>
                          ),
                    )}
                  </dd>
                </dl>
              </>
            )}
            <Link
              href={`${en ? "/en" : ""}/champions/${slug}#powers`}
              className="inline-flex min-h-11 items-center text-accent hover:underline"
            >
              {name} {t("viewPowers")}
            </Link>
          </div>
        </details>
      ))}
    </section>
  );
}
