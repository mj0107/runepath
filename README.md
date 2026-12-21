# runepath

레전드 오브 룬테라의 **챔피언의 길**을 한국어와 영어로 읽을 수 있는 팬 가이드입니다. 챔피언별 공략, 추천 능력, 유물 조합, 별자리 지도를 한곳에서 찾아볼 수 있습니다.

- 한국어: [runepath.info](https://www.runepath.info)
- English: [runepath.info/en](https://www.runepath.info/en)

## 화면 미리보기

![챔피언 목록 화면](docs/images/home.png)

| 챔피언 공략 상세 | 별자리 지도 |
| --- | --- |
| ![스웨인 공략 상세 화면](docs/images/champion-guide.png) | ![스웨인 별자리 지도 화면](docs/images/constellation.png) |

## 주요 기능

- **챔피언 공략 목록·상세**: 이름과 지역으로 챔피언을 찾고 개요·첫 손패와 운영·추천 능력·별자리 지도·추천 유물 조합을 확인합니다.
- **추천 능력 및 유물 조합**: 여러 출처에서 공통으로 꼽는 핵심 능력에 별도 표시를 두고 등급별로 정렬해 보여 줍니다. 유물 조합은 게임 화면처럼 배치하며 교체 가능한 슬롯을 직접 바꿔 볼 수 있습니다.
- **별자리 지도**: 위키의 좌표·해금 비용과 한국어 Data Dragon 능력 효과를 결합해 각 노드를 바로 확인합니다.
- **본문 툴팁**: 공략 문장 속 카드, 키워드, 아이템, 유물, 별 능력에 미리보기를 연결합니다.
- **유물 도감**: 이름 검색과 등급 필터로 유물을 찾고 해당 유물을 추천하는 챔피언 목록으로 이동합니다.
- **패치노트**: 사이트 업데이트 내역을 `/updates`에서 날짜별로 확인합니다.

## 개발 문서

- [작업별 지침](AGENTS.md)
- [실시간 문의 및 피드백 구현 계획](docs/plans/inquiries.md)

## 기술 스택

- **프레임워크**: Next.js 16, React 19
- **다국어**: `next-intl`
- **스타일**: Tailwind CSS 4
- **언어·도구**: TypeScript, pnpm, ESLint
- **분석**: `@vercel/analytics`

## 시작하기

Node.js와 `pnpm`이 필요합니다.

```bash
pnpm install
pnpm dev
```

브라우저에서 `http://localhost:3000`을 열면 됩니다. `dev`와 `build` 스크립트는 실행 전에 `scripts/champion-og.mjs`로 공유 이미지를 먼저 만듭니다.

```bash
pnpm build        # 프로덕션 빌드
pnpm start        # 빌드 결과 실행
pnpm lint         # ESLint 검사
pnpm exec tsc --noEmit  # 타입 검사
```

## 데이터 동기화

게임 공식 문구와 이미지는 빌드 시점에 내려받지 않고 아래 스크립트로 로컬에 저장한 뒤 버전 관리합니다.

```bash
pnpm sync:en               # 영어 공식 명칭, 효과, 카드 이미지 동기화
pnpm check:i18n            # 번역 누락과 공략 버전 확인
pnpm sync:lor              # 한국어 Data Dragon 데이터 및 에셋 동기화
pnpm sync:lor -- --offline # 기존 캐시(.cache/lor)와 이미지만 사용
pnpm sync:constellations   # 위키 별자리 좌표·비용 수집 후 Data Dragon 동기화
pnpm sync:thumbnails       # 챔피언·유물 WebP 썸네일 동기화
```

자세한 편집 절차와 동기화 규칙은 [content/README.md](content/README.md)에 정리되어 있습니다.

## 디렉터리 구조

```text
app/        # 페이지, 레이아웃, 공통 UI 컴포넌트, 사이트맵·robots
content/    # 챔피언별 공략, 출처 기록, 생성된 용어집, 패치노트(updates.ts)
public/     # 정적 에셋, 동기화된 아이콘·별자리 지도 이미지
scripts/    # Data Dragon·위키·썸네일·OG 이미지 생성 스크립트
```

## 참고 문서

- [content/README.md](content/README.md): 공략 편집 순서, Data Dragon 및 별자리 동기화 규칙
- [CHANGELOG.md](CHANGELOG.md): 버전별 변경 내역
- [AGENTS.md](AGENTS.md): 작업 규칙 및 검증 기준


## 영어 공략 관리

한국어 페이지는 기존 주소를 그대로 쓰고 영어 페이지는 앞에 `/en`만 붙이므로 상단 메뉴에서 언어를 전환해도 보고 있던 챔피언이나 검색·필터 상태가 그대로 이어집니다.

두 언어는 같은 컴포넌트를 공유하며 공통 UI 문구는 `messages/ko.json`과 `messages/en.json`에서 같은 키로 관리합니다. 한국어 공략을 수정할 때는 같은 폴더의 `guide.en.json`도 원문 순서에 맞춰 갱신한 뒤 `sourceVersion`을 한국어 공략 버전과 맞추세요.

게임 패치를 반영할 때는 `pnpm sync:lor`를 먼저 실행한 다음 `pnpm sync:en`으로 같은 버전의 Data Dragon 영문 명칭·효과·카드 이미지를 가져옵니다. 로컬 캐시가 이미 있다면 `pnpm sync:en -- --offline`으로도 갱신할 수 있습니다.

## 라이선스 및 안내

코드에는 [MIT 라이선스](LICENSE)를 적용합니다.

`runepath`는 Riot Games의 공식 프로젝트가 아니며, Riot Games가 보증하거나 공식적으로 지원하지 않습니다. 게임 데이터·명칭·이미지의 저작권은 Riot Games에 있습니다.

> runepath isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
