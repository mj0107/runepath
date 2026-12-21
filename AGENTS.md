<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## 별자리 지도 배경

- 위키의 별자리 전용 배경을 우선 사용한다.
- 위키에 배경이 없으면 Data Dragon 원화를 인게임 캡처와 대조해 같은 그림을 사용한다. 누누와 윌럼프 / 리산드라처럼 `reference-map.ts`에 `dimArt: true`를 설정해 배경 밝기만 60%로 낮춘다. 별과 번호, 연결선에는 필터를 적용하지 않는다.
- 일치하는 원화를 찾지 못하면 임의로 대체하지 않고 `TODO.md`에 기록한다.

## 추천 능력 추가

1. **원문 직접 확인**: 요약 검색 결과에 의존하지 않고 `content/sources/`의 출처(디시 지역 공략, RuneterraRelics, LoR 위키 등) 원문을 직접 읽어 추천 능력과 피해야 할 시너지를 확인한다. `references.powers`에는 실제로 추천 능력 근거를 확인한 출처만 넣고, 작업 보고 시 확인한 URL과 원문 해당 부분을 함께 인용한다.
2. **Data Dragon 전체 원본 대조**: `content/glossary/powers.generated.json`은 기존 가이드에서 참조된 일부 능력만 담고 있다. ID·공식 한국어 명칭·효과·등급은 반드시 `.cache/lor/<version>/adventure/ko_kr/data/powers-ko_kr.json` 전체 원본에서 대조한다. 영문명이나 유사 효과로 추정 매칭하지 않는다(예: `Bouncing Blades`는 `P0174` 현혹의 비수가 아니라 `P0104` 단검 투척).
3. **가이드 반영 형식** (`content/guides/<slug>/guide.ts`):
   - `powers`의 이름·효과·등급은 직접 적지 않고 `powers.generated.json`에서 읽어온다.
   - 숫자 순위는 매기지 않고, 여러 출처가 공통으로 짚는 최우선 핵심 능력만 `core: true`로 표시한다. 화면 정렬(`core` 우선 → `전설급 → 서사급 → 희귀급 → 일반급`)은 `champion-guide.tsx`가 자동 처리한다.
   - 피해야 할 시너지나 주의점은 `powersNote`에 따로 적는다.
   - 능력 표시에는 Data Dragon `-full.png` 통이미지가 아니라 `public/lor/powers/{id}.webp` 원형 아이콘 + HTML 텍스트를 사용한다.
4. **동기화 및 검증**:
   - `guide.ts` 수정 후 `node scripts/sync-lor.mjs`(캐시가 모두 있으면 `--offline`)를 실행해 `powers.generated.json`, `public/lor/powers/{id}.webp`, 관련 카드 툴팁(`cards.json`)을 자동 갱신한다.
   - `note`·`powersNote`에 쓴 주문·카드명이 실제 Data Dragon 카드명과 일치하는지, 일반 명사가 의도치 않은 카드 툴팁(예: 저주 카드 `제압`)으로 매칭되지 않는지 확인한다.
   - `humanize-scan`으로 문장을 검증하고, UI·접근성(`better-*` 스킬 또는 동등 기준)과 `pnpm exec tsc --noEmit && pnpm lint`로 마감한다.
   - Data Dragon에서 가져온 공식 명칭·효과 문구는 원문 그대로 두고, 직접 작성하는 설명(`note`, `powersNote` 등)만 `humanize-scan` 기준으로 자연스럽게 다듬는다. 본문에는 내부 능력 ID(`P0071` 등)를 적지 않는다.

## UI·UX 검증

- 컴포넌트나 UI/UX를 수정한 뒤에는 마감 전에 항상 해당 영역에 맞는 `better-*` 스킬(`better-interface`, `better-accessibility`, `better-layout`, `better-ui`, `better-typography`, `better-colors`, `better-writing`, `better-motion`)로 검증한다.

## 문서·커밋 규칙

- 어떤 문서나 글을 작성하거나 수정할 때는 항상 `humanize-scan`(문단 단위는 `humanize-korean`, 커밋 메시지는 `commit-ko`)으로 검증해 자연스러운 한국어로 다듬는다. Data Dragon에서 가져온 공식 명칭·효과 문구는 원문 그대로 둔다.
- 커밋은 최대한 챔피언별로 나누어 작성한다.

## 버전 관리

- **개별 공략 버전** (`content/guides/<slug>/guide.ts`의 `revision`): 해당 챔피언 공략 내용을 수정할 때 `version`(섹션 추가·구조 변경은 마이너, 문구·오타·소폭 수정은 패치)과 `reviewedAt`을 함께 갱신한다.
- **프로젝트 전체 버전** (`package.json`, `CHANGELOG.md`, `content/updates.ts`, `git tag vX.Y.Z`):
  - **마이너 (`0.x.0`)**: 새 기능·새 섹션·구조 변경이 포함된 작업 단위를 마감할 때 올린다.
  - **패치 (`0.x.y`)**: 버그 수정, 문구·오타 수정, 기존 기능의 소폭 개선을 마감할 때 올린다.
  - 사용자에게 보여 줄 변경 사항이 있으면 `content/updates.ts`(업데이트 내역 페이지)도 함께 갱신한다.
  - 단순 메모 수정(`AGENTS.md` 단독), 리팩토링, 중간 작업 커밋에는 태그나 버전을 올리지 않는다.
- 작업 단위가 끝나고 커밋할 때 위 기준으로 버전 갱신·`CHANGELOG.md` 기록·annotated tag(`vX.Y.Z`) 생성 여부를 스스로 판단해 처리하고 보고한다. 원격 푸시(`git push --tags`)는 사용자가 요청할 때만 실행한다.

## 다국어 관리

- 한국어와 영어는 같은 컴포넌트를 사용한다. 언어에 따라 문구, 공식 카드 이미지, 링크만 바꾼다.
- 한국어 공략을 수정하면 같은 폴더의 `guide.en.json`에서 해당 문구를 고친다. 유물 조합, 별자리 보너스, 추천 능력의 순서를 확인한 뒤 `sourceVersion`을 `revision.version`에 맞춘다.
- 공식 영문 명칭과 효과는 `pnpm sync:en`으로 동기화한다. 번역을 마치면 `pnpm check:i18n`을 실행하고 두 언어에서 같은 페이지를 열어 비교한다.
