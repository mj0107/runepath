import Link from "next/link";
import { currentPatch } from "../catalog";
import { Brand } from "./brand";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-[#0a121dde] text-sm text-[#c4c6ca]">
      <div className="h-px bg-linear-to-r from-transparent via-[#9e8250] to-transparent" />
      <div className="catalog-width flex flex-col gap-4 py-6 desktop:flex-row desktop:items-center desktop:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex text-xl">
              <Brand />
            </span>
            <span className="text-[0.8125rem] text-[#e0d4bd]">
              챔피언의 길 비공식 팬 가이드
            </span>
          </div>
          <p className="mt-2 text-[0.8125rem] leading-relaxed text-pretty break-keep text-[#acb2bb]">
            runepath는 Riot Games의 공식 서비스가 아닙니다. 게임 원화와 지역
            로고의 저작권은 Riot Games에 있습니다.
          </p>
        </div>
        <nav
          aria-label="참고 자료"
          className="flex shrink-0 flex-wrap items-center gap-x-5 text-[0.8125rem] font-medium text-[#e7c48a] [&_a]:py-2 [&_a]:underline-offset-4 [&_a]:transition-colors [&_a]:duration-150 [&_a]:hover:text-title [&_a]:hover:underline"
        >
          <Link href="/updates">업데이트 내역</Link>
          <a
            href={`https://playruneterra.com/en-us/news/game-updates/${currentPatch.replace(".", "-")}-patch-notes`}
            target="_blank"
            rel="noopener noreferrer"
          >
            패치 {currentPatch} <span aria-hidden="true">↗</span>
            <span className="sr-only"> (새 탭)</span>
          </a>
          <a
            href="https://gall.dcinside.com/mgallery/board/view/?id=legendsofruneterra&no=652167"
            target="_blank"
            rel="noopener noreferrer"
          >
            공략 통합본 <span aria-hidden="true">↗</span>
            <span className="sr-only"> (새 탭)</span>
          </a>
          <a
            href="/lor/SOURCES.md"
            download="runepath-sources.md"
            aria-label="자료 출처 다운로드, 마크다운 파일"
          >
            자료 출처 <span aria-hidden="true">↓</span>
          </a>
        </nav>
      </div>
    </footer>
  );
}
