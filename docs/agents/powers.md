# 추천 능력 추가

1. **원문 직접 확인**: 검색 결과의 요약만 보고 판단하지 않는다. `content/sources/`에 기록한 디시 지역 공략, RuneterraRelics, LoR 위키 등의 원문을 읽고 추천 능력과 피해야 할 시너지를 확인한다. `references.powers`에는 추천 근거를 확인한 출처만 넣는다. 작업을 보고할 때는 해당 대목을 인용하고 원문 URL을 함께 적는다.
2. **Data Dragon 전체 원본 대조**: `content/glossary/powers.generated.json`은 기존 가이드에서 참조된 일부 능력만 담고 있다. ID / 공식 한국어 명칭 / 효과 / 등급은 반드시 `.cache/lor/<version>/adventure/ko_kr/data/powers-ko_kr.json` 전체 원본에서 대조한다. 영문명이나 효과가 비슷하다는 이유로 같은 능력이라고 추정하지 않는다. 예를 들어 `Bouncing Blades`는 `P0104` 단검 투척이다. `P0174` 현혹의 비수와 혼동하지 않는다.
3. **가이드 반영 형식** (`content/guides/<slug>/guide.ts`):
   - `powers`의 이름 / 효과 / 등급은 직접 적지 않고 `powers.generated.json`에서 읽어온다.
   - 숫자로 순위를 매기지 않는다. 여러 출처에서 최우선으로 꼽은 능력만 `core: true`로 표시한다. 화면 정렬(`core` 우선 → `전설급 → 서사급 → 희귀급 → 일반급`)은 `champion-guide.tsx`가 자동 처리한다.
   - 복제(P0074)와 완벽한 마나순환(P0075)은 모든 챔피언의 추천 목록 아래에 공통으로 표시한다. 챔피언별 활용법이 있을 때만 `powers`에 설명을 넣는다. 공통 능력에는 핵심 표시를 붙이지 않고, 우선순위가 낮아지는 상황을 한영 공통 안내에 적는다. 다른 전설 능력은 챔피언과 시너지가 있을 때 개별 추천하고, 핵심 전략을 방해하면 `powersNote`에 이유를 적는다. (#14)
   - 피해야 할 시너지나 주의점은 `powersNote`에 따로 적는다.
   - 능력은 `public/lor/powers/{id}.webp` 원형 아이콘과 HTML 텍스트로 표시한다. Data Dragon의 `-full.png` 통이미지는 사용하지 않는다.
4. **동기화 및 검증**:
   - `guide.ts` 수정 후 `node scripts/sync-lor.mjs`(캐시가 모두 있으면 `--offline`)를 실행해 `powers.generated.json`, `public/lor/powers/{id}.webp`, 관련 카드 툴팁(`cards.json`)을 자동 갱신한다.
   - `note` / `powersNote`에 쓴 주문 / 카드명이 실제 Data Dragon 카드명과 일치하는지, 일반 명사에 엉뚱한 카드 툴팁이 뜨지 않는지 확인한다. 예를 들어 일반 명사로 쓴 제압에 저주 카드 `제압` 툴팁이 뜨면 안 된다.
   - `humanize-scan`으로 문장을 검증하고 `better-*` 스킬 또는 동등한 기준으로 UI와 접근성을 점검한다. 마지막으로 `pnpm exec tsc --noEmit && pnpm lint`를 실행한다.
   - Data Dragon에서 가져온 공식 명칭 / 효과 문구는 원문 그대로 두고 직접 작성하는 설명(`note`, `powersNote` 등)만 `humanize-scan` 기준으로 자연스럽게 다듬는다. 본문에는 내부 능력 ID(`P0071` 등)를 적지 않는다.
