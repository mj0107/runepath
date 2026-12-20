"use client";

import Link from "next/link";
import { useState } from "react";
import type { updates } from "@/content/updates";

type Rows = NonNullable<(typeof updates)[number]["champions"]>;

export function ChampionChanges({ rows }: { rows: Rows }) {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const search = query.replaceAll(" ", "");
  const matches = rows.filter(({ name }) => name.replaceAll(" ", "").includes(search));
  const visible = expanded || search ? matches : matches.filter((row) => row.revision);

  return (
    <section className="mt-6 rounded border border-edge/40 bg-[#0a1422aa] px-4 py-3 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-2 py-2">
        <h3 className="font-semibold text-title">챔피언별 변경 내역</h3>
        <input
          type="search"
          aria-label="챔피언 이름 검색"
          placeholder="챔피언 이름 검색"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="min-h-11 w-full rounded border border-edge/60 bg-black/20 px-3 placeholder:text-muted sm:w-56"
        />
      </div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-sm">
        <p role="status" className="text-muted">
          {search
            ? matches.length
              ? `검색 결과 ${matches.length}명`
              : "일치하는 챔피언이 없어요. 다른 이름으로 검색해 보세요."
            : expanded
              ? `전체 챔피언 ${rows.length}명`
              : `수정 내역이 있는 챔피언 ${visible.length}명`}
        </p>
        {!search && (
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((open) => !open)}
            className="min-h-11 w-full rounded border border-edge/60 px-3 text-accent hover:border-highlight hover:text-title sm:w-auto"
          >
            {expanded ? "수정 내역이 있는 챔피언만 보기" : `챔피언 ${rows.length}명 모두 보기`}
          </button>
        )}
      </div>
      {visible.map(({ name, slug, core, others, revision }) => (
        <details key={slug} className="group border-t border-edge/30">
          <summary className="flex min-h-14 cursor-pointer list-none items-center gap-2 text-sm hover:text-title [&::-webkit-details-marker]:hidden">
            <strong className="mr-auto text-base text-parchment">{name}</strong>
            <span className="text-emerald-200">추가 {core.length + others.length}개</span>
            {revision && <span className="text-accent">수정</span>}
            <span aria-hidden="true" className="ml-1 text-lg group-open:rotate-45">+</span>
          </summary>
          <div className="space-y-2 pb-4 leading-7 text-copy">
            <h4 className="font-semibold text-emerald-200">추가한 추천 능력</h4>
            <p><strong className="text-title">핵심</strong> {core.join(" / ")}</p>
            {others.length > 0 && <p><strong>추천</strong> {others.join(" / ")}</p>}
            {revision && <>
              <h4 className="pt-2 font-semibold text-accent">추천 능력 주의 문구</h4>
              <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2">
                <dt className="text-muted">변경 전</dt>
                <dd className="whitespace-pre-wrap [overflow-wrap:anywhere]">
                  {revision.map((part, index) =>
                    typeof part === "string" ? part : part.before && (
                      <del key={index} className="rounded-sm bg-rose-400/20 text-rose-200 line-through">
                        {part.before}
                      </del>
                    )
                  )}
                </dd>
                <dt className="text-title">변경 후</dt>
                <dd className="whitespace-pre-wrap [overflow-wrap:anywhere]">
                  {revision.map((part, index) =>
                    typeof part === "string" ? part : part.after && (
                      <ins key={index} className="rounded-sm bg-emerald-400/20 text-emerald-200 font-semibold underline underline-offset-4">
                        {part.after}
                      </ins>
                    )
                  )}
                </dd>
              </dl>
            </>}
            <Link href={`/champions/${slug}#powers`} className="inline-flex min-h-11 items-center text-accent hover:underline">
              {name} 추천 능력 보기 →
            </Link>
          </div>
        </details>
      ))}
    </section>
  );
}
