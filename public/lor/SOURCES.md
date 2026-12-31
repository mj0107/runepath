# runepath 데이터 출처

2026-12-16 확인 / LoR 7.12 기준 / Riot Games 원화와 아이콘

## 명단과 가이드

[챔피언의 길 플레이 가능 명단](https://wiki.leagueoflegends.com/en-us/LoR:The_Path_of_Champions)의 90개 카드 코드를 app/champions.json의 id와 대조했습니다. 변형은 별도 항목입니다. icons는 명단의 지역을, region은 한국어 공략 분류를 표시합니다. focus는 카드별 가로 초점 위치(%)입니다. 가나다순으로 저장했습니다.

[한국어 공략 통합본](https://gall.dcinside.com/mgallery/board/view/?id=legendsofruneterra&no=652167)의 86개 항목은 post에 지역 글 번호를 기록했습니다. 나머지 아지르, 제라스, 리산드라, 블라디미르는 wiki에 영문 위키 문서명을 기록했습니다.

[라이엇 공식 패치 노트](https://playruneterra.com/en-us/news/game-updates/7-12-patch-notes)와 [LoR 위키 PoC 데이터](https://wiki.leagueoflegends.com/en-us/Module:LoRPoCData/data)를 대조해 90명 전체의 챔피언의 길 합류 패치를 `releasePatch`에 기록했습니다(Data Dragon에는 PoC 합류 패치 필드가 없습니다). 신규순 정렬은 이 값을 패치 버전 내림차순으로 비교하며, `app/catalog.ts`의 `currentPatch`와 일치할 때만 카드에 NEW 배지를 표시합니다. 패치 갱신 시 명단과 두 필드를 수동 검토합니다.

## 챔피언 원화 90장

[Riot LoR Data Dragon](https://developer.riotgames.com/docs/lor) 7_12_0 한국어 일반 세트 79장과 tpoc 11장의 fullAbsolutePath 원화를 폭 1280px WebP로 변환했습니다. 배경은 그웬 원화를 재사용합니다.

챔피언 목록은 원화에서 각 챔피언의 초점에 맞춰 5:4로 자른 WebP를 사용합니다. 기본 배율에서는 폭 240px, 고밀도 화면에서는 400px 이미지를 사용합니다. 기존 384px 이미지는 유물 도감에, 640px 이미지는 picture를 지원하지 않는 환경에 사용합니다. 명단이나 초점, 원화가 바뀌면 프로젝트 루트에서 `pnpm sync:thumbnails`를 실행합니다. 원화는 덮어쓰지 않습니다.

| 이름 | 프로젝트 파일 | 원본 PNG |
| --- | --- | --- |
| 가렌 | [01DE012.webp](champions/01DE012.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01DE012-full.png) |
| 그웬 | [06SI012.webp](champions/06SI012.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set6/ko_kr/img/cards/06SI012-full.png) |
| 나르 | [05BC161.webp](champions/05BC161.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set5/ko_kr/img/cards/05BC161-full.png) |
| 나미 | [05BW005.webp](champions/05BW005.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set5/ko_kr/img/cards/05BW005-full.png) |
| 나서스 | [04SH047.webp](champions/04SH047.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set4/ko_kr/img/cards/04SH047-full.png) |
| 노라 | [06BC015.webp](champions/06BC015.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set6cde/ko_kr/img/cards/06BC015-full.png) |
| 노틸러스 | [02BW053.webp](champions/02BW053.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set2/ko_kr/img/cards/02BW053-full.png) |
| 누누와 윌럼프 | [98FR021.webp](champions/98FR021.webp) | [Riot Data Dragon TPoC](https://dd.b.pvp.net/7_12_0/tpoc/ko_kr/img/cards/98FR021-full.png) |
| 니달리 | [07SH013.webp](champions/07SH013.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set7b/ko_kr/img/cards/07SH013-full.png) |
| 니코 | [07RU012.webp](champions/07RU012.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set7b/ko_kr/img/cards/07RU012-full.png) |
| 닐라 | [08BW008.webp](champions/08BW008.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set8/ko_kr/img/cards/08BW008-full.png) |
| 다리우스 | [01NX038.webp](champions/01NX038.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01NX038-full.png) |
| 다이애나 | [03MT056.webp](champions/03MT056.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set3/ko_kr/img/cards/03MT056-full.png) |
| 럭스 | [01DE042.webp](champions/01DE042.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01DE042-full.png) |
| 럭스: 광명 | [09DE034.webp](champions/09DE034.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set9/ko_kr/img/cards/09DE034-full.png) |
| 레오나 | [03MT054.webp](champions/03MT054.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set3/ko_kr/img/cards/03MT054-full.png) |
| 르블랑 | [04NX004.webp](champions/04NX004.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set4/ko_kr/img/cards/04NX004-full.png) |
| 리 신 | [02IO006.webp](champions/02IO006.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set2/ko_kr/img/cards/02IO006-full.png) |
| 리산드라 | [04FR005.webp](champions/04FR005.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set4/ko_kr/img/cards/04FR005-full.png) |
| 릴리아 | [09IO052.webp](champions/09IO052.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set9/ko_kr/img/cards/09IO052-full.png) |
| 마스터 이 | [06IO008.webp](champions/06IO008.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set6cde/ko_kr/img/cards/06IO008-full.png) |
| 멜 | [98PZ006.webp](champions/98PZ006.webp) | [Riot Data Dragon TPoC](https://dd.b.pvp.net/7_12_0/tpoc/ko_kr/img/cards/98PZ006-full.png) |
| 모데카이저 | [08SI042.webp](champions/08SI042.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set8/ko_kr/img/cards/08SI042-full.png) |
| 모르가나 | [08MT003.webp](champions/08MT003.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set8/ko_kr/img/cards/08MT003-full.png) |
| 미스 포츈 | [02BW022.webp](champions/02BW022.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set2/ko_kr/img/cards/02BW022-full.png) |
| 바드 | [06RU001.webp](champions/06RU001.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set6/ko_kr/img/cards/06RU001-full.png) |
| 바루스 | [06RU009.webp](champions/06RU009.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set6cde/ko_kr/img/cards/06RU009-full.png) |
| 바이 | [02PZ008.webp](champions/02PZ008.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set2/ko_kr/img/cards/02PZ008-full.png) |
| 베이가 | [05BC093.webp](champions/05BC093.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set5/ko_kr/img/cards/05BC093-full.png) |
| 베인 | [06DE021.webp](champions/06DE021.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set6cde/ko_kr/img/cards/06DE021-full.png) |
| 벡스 | [09BC001.webp](champions/09BC001.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set9/ko_kr/img/cards/09BC001-full.png) |
| 볼리베어 | [08FR001.webp](champions/08FR001.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set8/ko_kr/img/cards/08FR001-full.png) |
| 블라디미르 | [01NX006.webp](champions/01NX006.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01NX006-full.png) |
| 비에고 | [04SI055.webp](champions/04SI055.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set4/ko_kr/img/cards/04SI055-full.png) |
| 빅토르 | [03PZ003.webp](champions/03PZ003.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set3/ko_kr/img/cards/03PZ003-full.png) |
| 사미라 | [07NX007.webp](champions/07NX007.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set7/ko_kr/img/cards/07NX007-full.png) |
| 세트 | [07IO011.webp](champions/07IO011.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set7/ko_kr/img/cards/07IO011-full.png) |
| 소라카 | [03MT055.webp](champions/03MT055.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set3/ko_kr/img/cards/03MT055-full.png) |
| 쉔 | [01IO032.webp](champions/01IO032.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01IO032-full.png) |
| 쉬바나 | [03DE011.webp](champions/03DE011.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set3/ko_kr/img/cards/03DE011-full.png) |
| 스웨인 | [02NX007.webp](champions/02NX007.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set2/ko_kr/img/cards/02NX007-full.png) |
| 쓰레쉬 | [01SI052.webp](champions/01SI052.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01SI052-full.png) |
| 아리 | [05IO004.webp](champions/05IO004.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set5/ko_kr/img/cards/05IO004-full.png) |
| 아우렐리온 솔 | [03MT087.webp](champions/03MT087.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set3/ko_kr/img/cards/03MT087-full.png) |
| 아지르 | [04SH003.webp](champions/04SH003.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set4/ko_kr/img/cards/04SH003-full.png) |
| 아크샨 | [04SH130.webp](champions/04SH130.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set4/ko_kr/img/cards/04SH130-full.png) |
| 아트록스 | [06RU026.webp](champions/06RU026.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set6cde/ko_kr/img/cards/06RU026-full.png) |
| 암베사 | [98NX003.webp](champions/98NX003.webp) | [Riot Data Dragon TPoC](https://dd.b.pvp.net/7_12_0/tpoc/ko_kr/img/cards/98NX003-full.png) |
| 애니 | [06NX012.webp](champions/06NX012.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set6/ko_kr/img/cards/06NX012-full.png) |
| 애니비아 | [01FR024.webp](champions/01FR024.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01FR024-full.png) |
| 애쉬 | [01FR038.webp](champions/01FR038.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01FR038-full.png) |
| 야스오 | [01IO015.webp](champions/01IO015.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01IO015-full.png) |
| 에코 | [04PZ001.webp](champions/04PZ001.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set4/ko_kr/img/cards/04PZ001-full.png) |
| 엘리스 | [01SI053.webp](champions/01SI053.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01SI053-full.png) |
| 영혼의 꽃 마스터 이 | [98SB030.webp](champions/98SB030.webp) | [Riot Data Dragon TPoC](https://dd.b.pvp.net/7_12_0/tpoc/ko_kr/img/cards/98SB030-full.png) |
| 영혼의 꽃 아리 | [98SB020.webp](champions/98SB020.webp) | [Riot Data Dragon TPoC](https://dd.b.pvp.net/7_12_0/tpoc/ko_kr/img/cards/98SB020-full.png) |
| 영혼의 꽃 야스오 | [98SB037.webp](champions/98SB037.webp) | [Riot Data Dragon TPoC](https://dd.b.pvp.net/7_12_0/tpoc/ko_kr/img/cards/98SB037-full.png) |
| 영혼의 꽃 이블린 | [98SB013.webp](champions/98SB013.webp) | [Riot Data Dragon TPoC](https://dd.b.pvp.net/7_12_0/tpoc/ko_kr/img/cards/98SB013-full.png) |
| 영혼의 꽃 킨드레드 | [98SB044.webp](champions/98SB044.webp) | [Riot Data Dragon TPoC](https://dd.b.pvp.net/7_12_0/tpoc/ko_kr/img/cards/98SB044-full.png) |
| 영혼의 꽃 티모 | [98SB031.webp](champions/98SB031.webp) | [Riot Data Dragon TPoC](https://dd.b.pvp.net/7_12_0/tpoc/ko_kr/img/cards/98SB031-full.png) |
| 오른 | [06FR011.webp](champions/06FR011.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set6cde/ko_kr/img/cards/06FR011-full.png) |
| 우디르 | [05FR013.webp](champions/05FR013.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set5/ko_kr/img/cards/05FR013-full.png) |
| 워윅 | [98PZ001.webp](champions/98PZ001.webp) | [Riot Data Dragon TPoC](https://dd.b.pvp.net/7_12_0/tpoc/ko_kr/img/cards/98PZ001-full.png) |
| 유미 | [05BC029.webp](champions/05BC029.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set5/ko_kr/img/cards/05BC029-full.png) |
| 이블린 | [06RU025.webp](champions/06RU025.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set6/ko_kr/img/cards/06RU025-full.png) |
| 일라오이 | [06BW006.webp](champions/06BW006.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set6/ko_kr/img/cards/06BW006-full.png) |
| 잔나 | [08PZ001.webp](champions/08PZ001.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set8/ko_kr/img/cards/08PZ001-full.png) |
| 장로 드래곤 | [08RU014.webp](champions/08RU014.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set8/ko_kr/img/cards/08RU014-full.png) |
| 잭 | [07BW002.webp](champions/07BW002.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set7/ko_kr/img/cards/07BW002-full.png) |
| 잭스 | [06RU008.webp](champions/06RU008.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set6cde/ko_kr/img/cards/06RU008-full.png) |
| 제라스 | [05SH014.webp](champions/05SH014.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set5/ko_kr/img/cards/05SH014-full.png) |
| 제이스 | [05PZ022.webp](champions/05PZ022.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set5/ko_kr/img/cards/05PZ022-full.png) |
| 조이 | [03MT009.webp](champions/03MT009.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set3/ko_kr/img/cards/03MT009-full.png) |
| 진 | [06RU002.webp](champions/06RU002.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set6/ko_kr/img/cards/06RU002-full.png) |
| 징크스 | [01PZ040.webp](champions/01PZ040.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01PZ040-full.png) |
| 카이사 | [06SH009.webp](champions/06SH009.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set6/ko_kr/img/cards/06SH009-full.png) |
| 케이틀린 | [05PZ006.webp](champions/05PZ006.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set5/ko_kr/img/cards/05PZ006-full.png) |
| 케인 | [06RU005.webp](champions/06RU005.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set6cde/ko_kr/img/cards/06RU005-full.png) |
| 케일 | [06MT008.webp](champions/06MT008.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set6cde/ko_kr/img/cards/06MT008-full.png) |
| 킨드레드 | [04SI005.webp](champions/04SI005.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set4/ko_kr/img/cards/04SI005-full.png) |
| 탈리야 | [04SH073.webp](champions/04SH073.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set4/ko_kr/img/cards/04SH073-full.png) |
| 탐 켄치 | [03BW004.webp](champions/03BW004.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set3/ko_kr/img/cards/03BW004-full.png) |
| 트린다미어 | [01FR039.webp](champions/01FR039.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01FR039-full.png) |
| 트위스티드 페이트 | [02BW026.webp](champions/02BW026.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set2/ko_kr/img/cards/02BW026-full.png) |
| 티모 | [01PZ008.webp](champions/01PZ008.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01PZ008-full.png) |
| 파이크 | [04BW005.webp](champions/04BW005.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set4/ko_kr/img/cards/04BW005-full.png) |
| 포로 왕 | [07RU015.webp](champions/07RU015.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set7b/ko_kr/img/cards/07RU015-full.png) |
| 피들스틱 | [98RU004.webp](champions/98RU004.webp) | [Riot Data Dragon TPoC](https://dd.b.pvp.net/7_12_0/tpoc/ko_kr/img/cards/98RU004-full.png) |
| 하이머딩거 | [01PZ056.webp](champions/01PZ056.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01PZ056-full.png) |
| 헤카림 | [01SI042.webp](champions/01SI042.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01SI042-full.png) |

## 지역 로고 12개

Riot Core 한국어판의 iconAbsolutePath 원본입니다.

| 지역 | 프로젝트 파일 | 원본 PNG |
| --- | --- | --- |
| 데마시아 | [Demacia.webp](regions/Demacia.webp) | [Riot Core](https://dd.b.pvp.net/7_12_0/core/ko_kr/img/regions/icon-demacia.png) |
| 녹서스 | [Noxus.webp](regions/Noxus.webp) | [Riot Core](https://dd.b.pvp.net/7_12_0/core/ko_kr/img/regions/icon-noxus.png) |
| 아이오니아 | [Ionia.webp](regions/Ionia.webp) | [Riot Core](https://dd.b.pvp.net/7_12_0/core/ko_kr/img/regions/icon-ionia.png) |
| 프렐요드 | [Freljord.webp](regions/Freljord.webp) | [Riot Core](https://dd.b.pvp.net/7_12_0/core/ko_kr/img/regions/icon-freljord.png) |
| 필트오버 & 자운 | [PiltoverZaun.webp](regions/PiltoverZaun.webp) | [Riot Core](https://dd.b.pvp.net/7_12_0/core/ko_kr/img/regions/icon-piltoverzaun.png) |
| 빌지워터 | [Bilgewater.webp](regions/Bilgewater.webp) | [Riot Core](https://dd.b.pvp.net/7_12_0/core/ko_kr/img/regions/icon-bilgewater.png) |
| 그림자 군도 | [ShadowIsles.webp](regions/ShadowIsles.webp) | [Riot Core](https://dd.b.pvp.net/7_12_0/core/ko_kr/img/regions/icon-shadowisles.png) |
| 타곤 | [Targon.webp](regions/Targon.webp) | [Riot Core](https://dd.b.pvp.net/7_12_0/core/ko_kr/img/regions/icon-targon.png) |
| 슈리마 | [Shurima.webp](regions/Shurima.webp) | [Riot Core](https://dd.b.pvp.net/7_12_0/core/ko_kr/img/regions/icon-shurima.png) |
| 밴들 시티 | [BandleCity.webp](regions/BandleCity.webp) | [Riot Core](https://dd.b.pvp.net/7_12_0/core/ko_kr/img/regions/icon-bandlecity.png) |
| 룬테라 | [Runeterra.webp](regions/Runeterra.webp) | [Riot Core](https://dd.b.pvp.net/7_12_0/core/ko_kr/img/regions/icon-runeterra.png) |
| 영혼의 꽃 | [SpiritBlossom.webp](regions/SpiritBlossom.webp) | [Riot Core](https://dd.b.pvp.net/7_12_0/core/ko_kr/img/regions/icon-spiritblossom.png) |

## 스웨인 상세 공략

[별자리 이미지와 노드 좌표](https://wiki.leagueoflegends.com/en-us/LoR:Swain/PoC#Constellation) / [녹서스 유물 조합 및 운영 참고](https://gall.dcinside.com/mgallery/board/view/?id=legendsofruneterra&no=680508)

라이엇 7_12_0 한국어판 Set 2와 Adventure 데이터를 사용했습니다. 별자리 보너스 설명은 위키와 [아이템 데이터](https://dd.b.pvp.net/7_12_0/adventure/ko_kr/data/items-ko_kr.json)를 대조했습니다.

| 항목 | 프로젝트 파일 | 원본 PNG |
| --- | --- | --- |
| 스웨인 | [02NX007.webp](cards/02NX007.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set2/ko_kr/img/cards/02NX007.png) |
| 스웨인 레벨 업 | [02NX007T2.webp](cards/02NX007T2.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set2/ko_kr/img/cards/02NX007T2.png) |
| 마나순환 | [P0067.webp](powers/P0067.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/adventure/ko_kr/img/powers/P0067.png) |
| 습격대 | [P0085.webp](powers/P0085.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/adventure/ko_kr/img/powers/P0085.png) |
| 약자를 짓밟아라 II | [P0410.webp](powers/P0410.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/adventure/ko_kr/img/powers/P0410.png) |
| 무고한 희생자 | [P0411.webp](powers/P0411.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/adventure/ko_kr/img/powers/P0411.png) |
| 약자를 짓밟아라 | [P0412.webp](powers/P0412.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/adventure/ko_kr/img/powers/P0412.png) |
| 악의 승천 | [P0471.webp](powers/P0471.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/adventure/ko_kr/img/powers/P0471.png) |
| 천벌자리의 보물 | [R0012.webp](relics/160/R0012.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/adventure/ko_kr/img/relics/R0012.png) |
| 역조 포대 | [R0034.webp](relics/160/R0034.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/adventure/ko_kr/img/relics/R0034.png) |
| 관리자의 관문 부수기 | [R0038.webp](relics/160/R0038.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/adventure/ko_kr/img/relics/R0038.png) |
| 장전된 화약 | [R0065.webp](relics/160/R0065.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/adventure/ko_kr/img/relics/R0065.png) |
| 스웨인의 까마귀 군대 | [R0104.webp](relics/160/R0104.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/adventure/ko_kr/img/relics/R0104.png) |
| 스웨인 별자리 | [swain.webp](constellations/swain.webp) | [LoR Wiki](https://wiki.leagueoflegends.com/en-us/images/Swain_TPoC_Constellation.png) |
| 발끝 회전 | [07NX014.webp](cards/07NX014.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set7/ko_kr/img/cards/07NX014.png) |
| 야스오 | [01IO015.webp](cards/01IO015.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01IO015.png) |
| 거미 보초 | [01NX046.webp](cards/01NX046.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01NX046.png) |
| 군단 파괴 공작원 | [01NX040.webp](cards/01NX040.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01NX040.png) |
| 집거미 | [01NX055.webp](cards/01NX055.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01NX055.png) |
| 포탄 세례 | [02BW028T1.webp](cards/02BW028T1.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set2/ko_kr/img/cards/02BW028T1.png) |
| 죽음의 손길 | [02NX008.webp](cards/02NX008.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set2/ko_kr/img/cards/02NX008.png) |
| 리 신 | [02IO006.webp](cards/02IO006.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set2/ko_kr/img/cards/02IO006.png) |
| 성난 화염불꽃 | [08NX003.webp](cards/08NX003.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set8/ko_kr/img/cards/08NX003.png) |
| 유목민의 메달 | [I0079.webp](items/I0079.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/adventure/ko_kr/img/items/I0079.png) |
| 불점술의 반향 | [I0116.webp](items/I0116.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/adventure/ko_kr/img/items/I0116.png) |
| 집중의 수정 | [I0067.webp](items/I0067.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/adventure/ko_kr/img/items/I0067.png) |
| 요들 차원문 | [I0063.webp](items/I0063.webp) | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/adventure/ko_kr/img/items/I0063.png) |

공략 자동 수집 이미지의 버전과 원본 주소는 [Data Dragon 출처 목록](dragon-sources.json)에서 관리합니다.

### 피들스틱 PvE 전용 이미지

- [기본 카드](cards/98RU004.webp) / [Riot Data Dragon TPoC](https://dd.b.pvp.net/7_12_0/tpoc/ko_kr/img/cards/98RU004.png)
- [레벨 업 카드](cards/98RU004T1.webp) / [Riot Data Dragon TPoC](https://dd.b.pvp.net/7_12_0/tpoc/ko_kr/img/cards/98RU004T1.png)
- [별자리](constellations/fiddlesticks.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/Fiddlesticks_TPoC_Constellation.png)

### 챔피언의 길 재화와 보상 아이콘

#### 파편

- [챔피언 파편](currencies/fragments/Champion_Fragment.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Champion_Fragment_icon.png)
- [만능 파편](currencies/fragments/Wild_Fragment.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Wild_Fragment_icon.png)

#### 별자리

- [보석](currencies/constellation/Gemstone.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Gemstone_icon.png)
- [노바 수정](currencies/constellation/Nova_Crystal.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Nova_Crystal_icon.png)
- [노바 파편](currencies/constellation/Nova_Shard.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Nova_Shard_icon.png)
- [별 수정](currencies/constellation/Star_Crystal.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Star_Crystal_icon.png)

#### 상점

- [코인](currencies/shop/Coin.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/Coin_icon.png)
- [영광](currencies/shop/Glory.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Glory_icon.png)
- [녹색 파편](currencies/shop/Shard.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/Shard_icon.png)
- [별가루](currencies/shop/Stardust.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/Stardust_icon.png)

#### 모험

- [골드](currencies/adventure/Gold_Coin.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Gold_Coin_icon.png)
- [다시 받기](currencies/adventure/Reroll.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Reroll_icon.png)
- [부활](currencies/adventure/Revive.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Revive_icon.png)

#### 룬

- [Rune](currencies/runes/Rune.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Rune_icon.png)
- [Rune Common](currencies/runes/Rune_Common.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Rune_Common_icon.png)
- [Rune Legendary](currencies/runes/Rune_Legendary.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Rune_Legendary_icon.png)
- [Rune Rare](currencies/runes/Rune_Rare.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Rune_Rare_icon.png)
- [Rune Shard](currencies/runes/Rune_Shard.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Rune_Shard_icon.png)
- [Rune Star](currencies/runes/Rune_Star.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Rune_Star_icon.png)

#### 성장

- [Challenge XP](currencies/progression/Challenge_XP.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Challenge_XP_icon.png)
- [Legend Level](currencies/progression/Legend_Level.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Legend_Level_icon.png)
- [Legend Points](currencies/progression/Legend_Points.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/Legend_Points_icon.png)

#### 금고

- [Bronze Vault](rewards/vaults/Bronze_Vault.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Bronze_Vault_icon.png)
- [Diamond Vault](rewards/vaults/Diamond_Vault.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Diamond_Vault_icon.png)
- [Gold Vault](rewards/vaults/Gold_Vault.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Gold_Vault_icon.png)
- [Platinum Vault](rewards/vaults/Platinum_Vault.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Platinum_Vault_icon.png)
- [Silver Vault](rewards/vaults/Silver_Vault.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Silver_Vault_icon.png)

#### 성물함

- [Bronze Reliquary](rewards/reliquaries/Bronze_Reliquary.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Bronze_Reliquary_icon.png)
- [Gold Reliquary](rewards/reliquaries/Gold_Reliquary.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Gold_Reliquary_icon.png)
- [Silver Reliquary](rewards/reliquaries/Silver_Reliquary.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Silver_Reliquary_icon.png)

#### 보상 용기

- [Gold Star Vessel](rewards/vessels/Gold_Star_Vessel.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Gold_Star_Vessel_icon.png)
- [Major Gemstone Vessel](rewards/vessels/Major_Gemstone_Vessel.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Major_Gemstone_Vessel_icon.png)
- [Minor Gemstone Vessel](rewards/vessels/Minor_Gemstone_Vessel.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Minor_Gemstone_Vessel_icon.png)
- [Nova Crystal Vessel](rewards/vessels/Nova_Crystal_Vessel.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Nova_Crystal_Vessel_icon.png)
- [Silver Star Vessel](rewards/vessels/Silver_Star_Vessel.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Silver_Star_Vessel_icon.png)
- [Spirit Blossom Runic Vessel](rewards/vessels/Spirit_Blossom_Runic_Vessel.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Spirit_Blossom_Runic_Vessel_icon.png)

#### 상자

- [Spirit Blossom Chest](rewards/chests/Spirit_Blossom_Chest.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Spirit_Blossom_Chest_icon.png)
- [Superior Spirit Blossom Chest](rewards/chests/Superior_Spirit_Blossom_Chest.webp) / [LoR 위키 원본](https://wiki.leagueoflegends.com/en-us/images/PoC_Superior_Spirit_Blossom_Chest_icon.png)
- [constellations/gwen.png](https://wiki.leagueoflegends.com/en-us/images/Gwen_TPoC_Constellation.png) / LoR 위키
- [constellations/gnar.png](https://wiki.leagueoflegends.com/en-us/images/Gnar_TPoC_Constellation.png) / LoR 위키
- [constellations/nami.png](https://wiki.leagueoflegends.com/en-us/images/Nami_TPoC_Constellation.png) / LoR 위키
- [constellations/nasus.png](https://wiki.leagueoflegends.com/en-us/images/Nasus_TPoC_Constellation.png) / LoR 위키
- [constellations/norra.png](https://wiki.leagueoflegends.com/en-us/images/Norra_TPoC_Constellation.png) / LoR 위키
- [constellations/nautilus.png](https://wiki.leagueoflegends.com/en-us/images/Nautilus_TPoC_Constellation.png) / LoR 위키
- [constellations/nidalee.png](https://wiki.leagueoflegends.com/en-us/images/Nidalee_TPoC_Constellation.png) / LoR 위키
- [constellations/neeko.png](https://wiki.leagueoflegends.com/en-us/images/Neeko_TPoC_Constellation.png) / LoR 위키
- [constellations/nilah.png](https://wiki.leagueoflegends.com/en-us/images/Nilah_TPoC_Constellation.png) / LoR 위키
- [constellations/darius.png](https://wiki.leagueoflegends.com/en-us/images/Darius_TPoC_Constellation.png) / LoR 위키
- [constellations/diana.png](https://wiki.leagueoflegends.com/en-us/images/Diana_TPoC_Constellation.png) / LoR 위키
- [constellations/lux.png](https://wiki.leagueoflegends.com/en-us/images/Lux_TPoC_Constellation.png) / LoR 위키
- [constellations/lux-illuminated.png](https://wiki.leagueoflegends.com/en-us/images/LuxIlluminated_TPoC_Constellation.png) / LoR 위키
- [constellations/leona.png](https://wiki.leagueoflegends.com/en-us/images/Leona_TPoC_Constellation.png) / LoR 위키
- [constellations/leblanc.png](https://wiki.leagueoflegends.com/en-us/images/LeBlanc_TPoC_Constellation.png) / LoR 위키
- [constellations/lee-sin.png](https://wiki.leagueoflegends.com/en-us/images/LeeSin_TPoC_Constellation.png) / LoR 위키
- [constellations/lillia.png](https://wiki.leagueoflegends.com/en-us/images/Lillia_TPoC_Constellation.png) / LoR 위키
- [constellations/master-yi.png](https://wiki.leagueoflegends.com/en-us/images/MasterYi_TPoC_Constellation.png) / LoR 위키
- [constellations/mel.png](https://wiki.leagueoflegends.com/en-us/images/Mel_TPoC_Constellation.png) / LoR 위키
- [constellations/mordekaiser.png](https://wiki.leagueoflegends.com/en-us/images/Mordekaiser_TPoC_Constellation.png) / LoR 위키
- [constellations/morgana.png](https://wiki.leagueoflegends.com/en-us/images/Morgana_TPoC_Constellation.png) / LoR 위키
- [constellations/miss-fortune.png](https://wiki.leagueoflegends.com/en-us/images/MissFortune_TPoC_Constellation.png) / LoR 위키
- [constellations/bard.png](https://wiki.leagueoflegends.com/en-us/images/Bard_TPoC_Constellation.png) / LoR 위키
- [constellations/varus.png](https://wiki.leagueoflegends.com/en-us/images/Varus_TPoC_Constellation.png) / LoR 위키
- [constellations/vi.png](https://wiki.leagueoflegends.com/en-us/images/Vi_TPoC_Constellation.png) / LoR 위키
- [constellations/vayne.png](https://wiki.leagueoflegends.com/en-us/images/Vayne_TPoC_Constellation.png) / LoR 위키
- [constellations/vex.png](https://wiki.leagueoflegends.com/en-us/images/Vex_TPoC_Constellation.png) / LoR 위키
- [constellations/volibear.png](https://wiki.leagueoflegends.com/en-us/images/Volibear_TPoC_Constellation.png) / LoR 위키
- [constellations/viego.png](https://wiki.leagueoflegends.com/en-us/images/Viego_TPoC_Constellation.png) / LoR 위키
- [constellations/viktor.png](https://wiki.leagueoflegends.com/en-us/images/Viktor_TPoC_Constellation.png) / LoR 위키
- [constellations/samira.png](https://wiki.leagueoflegends.com/en-us/images/Samira_TPoC_Constellation.png) / LoR 위키
- [constellations/sett.png](https://wiki.leagueoflegends.com/en-us/images/Sett_TPoC_Constellation.png) / LoR 위키
- [constellations/shyvana.png](https://wiki.leagueoflegends.com/en-us/images/Shyvana_TPoC_Constellation.png) / LoR 위키
- [constellations/thresh.png](https://wiki.leagueoflegends.com/en-us/images/Thresh_TPoC_Constellation.png) / LoR 위키
- [constellations/ahri.png](https://wiki.leagueoflegends.com/en-us/images/Ahri_TPoC_Constellation.png) / LoR 위키
- [constellations/aurelion-sol.png](https://wiki.leagueoflegends.com/en-us/images/AurelionSol_TPoC_Constellation.png) / LoR 위키
- [constellations/akshan.png](https://wiki.leagueoflegends.com/en-us/images/Akshan_TPoC_Constellation.png) / LoR 위키
- [constellations/aatrox.png](https://wiki.leagueoflegends.com/en-us/images/Aatrox_TPoC_Constellation.png) / LoR 위키
- [constellations/ambessa.png](https://wiki.leagueoflegends.com/en-us/images/Ambessa_TPoC_Constellation.png) / LoR 위키
- [constellations/annie.png](https://wiki.leagueoflegends.com/en-us/images/Annie_TPoC_Constellation.png) / LoR 위키
- [constellations/anivia.png](https://wiki.leagueoflegends.com/en-us/images/Anivia_TPoC_Constellation.png) / LoR 위키
- [constellations/ashe.png](https://wiki.leagueoflegends.com/en-us/images/Ashe_TPoC_Constellation.png) / LoR 위키
- [constellations/yasuo.png](https://wiki.leagueoflegends.com/en-us/images/Yasuo_TPoC_Constellation.png) / LoR 위키
- [constellations/ekko.png](https://wiki.leagueoflegends.com/en-us/images/Ekko_TPoC_Constellation.png) / LoR 위키
- [constellations/elise.png](https://wiki.leagueoflegends.com/en-us/images/Elise_TPoC_Constellation.png) / LoR 위키
- [constellations/spirit-blossom-master-yi.png](https://wiki.leagueoflegends.com/en-us/images/SpiritBlossomMasterYi_TPoC_Constellation.png) / LoR 위키
- [constellations/spirit-blossom-ahri.png](https://wiki.leagueoflegends.com/en-us/images/SpiritBlossomAhri_TPoC_Constellation.png) / LoR 위키
- [constellations/spirit-blossom-yasuo.png](https://wiki.leagueoflegends.com/en-us/images/SpiritBlossomYasuo_TPoC_Constellation.png) / LoR 위키
- [constellations/spirit-blossom-evelynn.png](https://wiki.leagueoflegends.com/en-us/images/SpiritBlossomEvelynn_TPoC_Constellation.png) / LoR 위키
- [constellations/spirit-blossom-kindred.png](https://wiki.leagueoflegends.com/en-us/images/SpiritBlossomKindred_TPoC_Constellation.png) / LoR 위키
- [constellations/spirit-blossom-teemo.png](https://wiki.leagueoflegends.com/en-us/images/SpiritBlossomTeemo_TPoC_Constellation.png) / LoR 위키
- [constellations/ornn.png](https://wiki.leagueoflegends.com/en-us/images/Ornn_TPoC_Constellation.png) / LoR 위키
- [constellations/warwick.png](https://wiki.leagueoflegends.com/en-us/images/Warwick_TPoC_Constellation.png) / LoR 위키
- [constellations/yuumi.png](https://wiki.leagueoflegends.com/en-us/images/Yuumi_TPoC_Constellation.png) / LoR 위키
- [constellations/evelynn.png](https://wiki.leagueoflegends.com/en-us/images/Evelynn_TPoC_Constellation.png) / LoR 위키
- [constellations/elder-dragon.png](https://wiki.leagueoflegends.com/en-us/images/ElderDragon_TPoC_Constellation.png) / LoR 위키
- [constellations/jack.png](https://wiki.leagueoflegends.com/en-us/images/Jack_TPoC_Constellation.png) / LoR 위키
- [constellations/jax.png](https://wiki.leagueoflegends.com/en-us/images/Jax_TPoC_Constellation.png) / LoR 위키
- [constellations/jayce.png](https://wiki.leagueoflegends.com/en-us/images/Jayce_TPoC_Constellation.png) / LoR 위키
- [constellations/jhin.png](https://wiki.leagueoflegends.com/en-us/images/Jhin_TPoC_Constellation.png) / LoR 위키
- [constellations/jinx.png](https://wiki.leagueoflegends.com/en-us/images/Jinx_TPoC_Constellation.png) / LoR 위키
- [constellations/kaisa.png](https://wiki.leagueoflegends.com/en-us/images/KaiSa_TPoC_Constellation.png) / LoR 위키
- [constellations/caitlyn.png](https://wiki.leagueoflegends.com/en-us/images/Caitlyn_TPoC_Constellation.png) / LoR 위키
- [constellations/kayn.png](https://wiki.leagueoflegends.com/en-us/images/Kayn_TPoC_Constellation.png) / LoR 위키
- [constellations/kayle.png](https://wiki.leagueoflegends.com/en-us/images/Kayle_TPoC_Constellation.png) / LoR 위키
- [constellations/taliyah.png](https://wiki.leagueoflegends.com/en-us/images/Taliyah_TPoC_Constellation.png) / LoR 위키
- [constellations/tahm-kench.png](https://wiki.leagueoflegends.com/en-us/images/TahmKench_TPoC_Constellation.png) / LoR 위키
- [constellations/tryndamere.png](https://wiki.leagueoflegends.com/en-us/images/Tryndamere_TPoC_Constellation.png) / LoR 위키
- [constellations/twisted-fate.png](https://wiki.leagueoflegends.com/en-us/images/TwistedFate_TPoC_Constellation.png) / LoR 위키
- [constellations/teemo.png](https://wiki.leagueoflegends.com/en-us/images/Teemo_TPoC_Constellation.png) / LoR 위키
- [constellations/pyke.png](https://wiki.leagueoflegends.com/en-us/images/Pyke_TPoC_Constellation.png) / LoR 위키
- [constellations/heimerdinger.png](https://wiki.leagueoflegends.com/en-us/images/Heimerdinger_TPoC_Constellation.png) / LoR 위키

[가렌 별자리 배경](https://wiki.leagueoflegends.com/en-us/images/Garen_TPoC_Constellation.png)은 원본을 garen-art.png로 저장했다. 원본에 그려진 선은 화면에서 가리고 사용자 제공 게임 화면 기준으로 연결선을 표시한다.

[베이가 별자리 배경](https://wiki.leagueoflegends.com/en-us/images/Veigar_TPoC_Constellation.png)은 veigar-art.png로 저장했다. 원본의 연결선은 가리고 게임 화면에서 확인한 선을 별도로 표시한다.

[누누와 윌럼프](https://dd.b.pvp.net/7_12_0/tpoc/ko_kr/img/cards/98FR021T1-full.png)와 [리산드라](https://dd.b.pvp.net/7_12_0/set4/ko_kr/img/cards/04FR005T1-full.png)의 별자리 배경은 Data Dragon 7.12의 2레벨 원화를 WebP로 변환해 사용한다. 좌표와 연결선은 사용자가 제공한 게임 화면을 기준으로 한다.

게임 화면과 대조해 [블라디미르](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01NX006T1-full.png)와 [소라카](https://dd.b.pvp.net/7_12_0/set3/ko_kr/img/cards/03MT055T1-full.png)는 2레벨, [쉔](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01IO032-full.png)은 1레벨 원화를 사용했다. Data Dragon 7.12 원화를 WebP로 변환하고 배경 밝기만 60%로 낮췄다.

[아지르 2레벨](https://dd.b.pvp.net/7_12_0/set4/ko_kr/img/cards/04SH003T3-full.png)과 [우디르 1레벨](https://dd.b.pvp.net/7_12_0/set5/ko_kr/img/cards/05FR013-full.png)은 Data Dragon 원화를 WebP로 변환해 밝기 60%로 표시한다. [일라오이 별자리 배경](https://wiki.leagueoflegends.com/en-us/images/Illaoi_TPoC_Constellation.png)은 기존 선을 가리고 게임 화면 기준 연결선을 표시한다.

[잔나 별자리 배경](https://wiki.leagueoflegends.com/en-us/images/Janna_TPoC_Constellation.png)은 기존 선을 가리고 게임 화면에서 확인한 연결선을 표시한다. [제라스 1레벨](https://dd.b.pvp.net/7_12_0/set5/ko_kr/img/cards/05SH014-full.png)과 [조이 2레벨](https://dd.b.pvp.net/7_12_0/set3/ko_kr/img/cards/03MT009T1-full.png)은 Data Dragon 원화를 WebP로 변환해 밝기 60%로 표시한다.

[킨드레드](https://wiki.leagueoflegends.com/en-us/images/Kindred_TPoC_Constellation.png)와 [포로 왕](https://wiki.leagueoflegends.com/en-us/images/ThePoroKing_TPoC_Constellation.png)은 배경의 기존 선을 가리고 게임 화면 기준 연결선을 표시한다. [헤카림 1레벨](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01SI042-full.png)은 Data Dragon 원화를 WebP로 변환해 밝기 60%로 표시한다.

### Data Dragon 7.12 미수록 아이템 아이콘

Data Dragon 7_12_0 한국어 번들에 없는 아이템 2종은 LoR 위키 원본 PNG를 160×160 WebP로 변환해 로컬에 저장해 사용한다. 공식 데이터가 추가되면 교체한다.

| 항목 | 구분 | 프로젝트 파일 | 원본 PNG |
| --- | --- | --- | --- |
| 무시무시한 얼굴 (I0150) | 아이템 아이콘 | [I0150.webp](items/I0150.webp) | [LoR 위키](https://wiki.leagueoflegends.com/en-us/images/I0150.png) |
| 필트오버의 보안관 | 아이템 아이콘 | [The_Sheriff_of_Piltover.webp](items/The_Sheriff_of_Piltover.webp) | [LoR 위키](https://wiki.leagueoflegends.com/en-us/images/The_Sheriff_of_Piltover_LoR_item.png) |

## 모험 월드맵

- 라이엇 [룬테라 지도](https://map.leagueoflegends.com/en_US)의 [지형](https://map.leagueoflegends.com/assets/images/tiles/terrain_z1.jpg)과 [바다 마스크](https://map.leagueoflegends.com/assets/images/tiles/ocean_z1.jpg)를 사용한다. 악몽 모험의 붉은 색조는 CSS로 적용한다.
- LoR 위키의 [타곤 배경](https://wiki.leagueoflegends.com/en-us/images/Targon_PoC_Map.png)은 너비 1600px WebP로 변환했다.
- CommunityDragon에서 제공하는 게임 원본 중 [모험 표식 바탕](https://explore.communitydragon.org/lor/latest/assets/assetlibrary/ui/worldmap/textures/worldadv_pin_backing_256x256.png), [테두리](https://explore.communitydragon.org/lor/latest/assets/assetlibrary/ui/worldmap/textures/worldadv_pin_frame_256x256.png), [별](https://explore.communitydragon.org/lor/latest/assets/assetlibrary/ui/worldmap/textures/worldadv_pin_starframe_256x128.png), [위치 표시](https://explore.communitydragon.org/lor/latest/assets/art/ui/visdstyle/worldmap/sprites/pinplacementbase.png), [악몽 아이콘](https://explore.communitydragon.org/lor/latest/assets/assetlibrary/adventure/ui/textures/maplayericons/maplayericon_hard.png), [악몽 외곽 프레임](https://explore.communitydragon.org/lor/latest/assets/assetlibrary/adventure/ui/textures/maplayerframes/hardmode_frame.png), [상단 모서리 프레임](https://explore.communitydragon.org/lor/latest/assets/assetlibrary/ui/worldmap/textures/primarynav_corner_frame_256x256.png), [지역 표식 바탕](https://explore.communitydragon.org/lor/latest/assets/art/ui/visdstyle/worldmap/sprites/regionpinbg_128x128.png), [뒤로가기 아이콘](https://explore.communitydragon.org/lor/latest/assets/assetlibrary/ui/worldmap/worldmaphud/worldmaphud_backbutton_icon.png), [확대 아이콘](https://explore.communitydragon.org/lor/latest/assets/art/ui/visdstyle/adventure/hud%20sprites/zoom_plus.png), [축소 아이콘](https://explore.communitydragon.org/lor/latest/assets/art/ui/visdstyle/adventure/hud%20sprites/zoom_minus.png), [지도 초기화 아이콘](https://explore.communitydragon.org/lor/latest/assets/assetlibrary/ui/worldmap/textures/hud_findadventure_128x128.png), [월드맵 구름 클러스터](https://explore.communitydragon.org/lor/latest/assets/assetlibrary/labs/maps/power4/bilgewater/textures/power4_bilgewater_clouds_tx.png), [타곤 구름](https://explore.communitydragon.org/lor/latest/assets/assetlibrary/labs/maps/power4/targon/vfx/power4_map_mttargon_cloud_color_tx.png)을 사용한다.
- 타곤의 반짝임에는 Kenney의 [Particle Pack 1.1](https://github.com/Calinou/kenney-particle-pack/tree/ab7086639ee73be31abd87feb21bf1402d4e8144/addons/kenney_particle_pack)에서 가져온 `star_04.png`를 WebP로 변환해 사용한다. [CC0 라이선스](https://github.com/Calinou/kenney-particle-pack/blob/ab7086639ee73be31abd87feb21bf1402d4e8144/addons/kenney_particle_pack/LICENSE.txt)가 적용된다.
- 지역 표식의 나침반 테두리(`region-bezel.svg`)는 룬패스에서 직접 제작했다.
- 상시 모험 목록, 보상, 클리어 조건은 LoR 위키의 [LoR:World_Adventures](https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures)와 [LoR:Nightmare_Adventures](https://wiki.leagueoflegends.com/en-us/LoR:Nightmare_Adventures)를 참고한다.
- 조이 모험 칭호(`친구`, `초월체`)는 라이엇 [7.3 패치노트](https://playruneterra.com/ko-kr/news/game-updates/7-3-patch-notes)를 참고한다.
- 나가카보로스 모험 한국어 이름(`파도 아래 심연의 목소리`)은 라이엇 [7.6 패치노트](https://playruneterra.com/ko-kr/news/game-updates/7-6-patch-notes)를 참고한다.

### 보스 초상화 8장

Riot LoR Data Dragon 7_12_0 한국어 일반 세트의 `fullAbsolutePath` 원화(2048×1024)를 가로 초점 기준으로 5:4 비율(1280×1024)로 잘라 폭 240px WebP(품질 80)로 변환했다. 나머지 19개 모험(고유 18종)은 `champions/240/` 파일을 그대로 사용한다.

| 보스 | 프로젝트 파일 | 가로 초점 | 원본 PNG |
| --- | --- | --- | --- |
| 제드 | [01IO009.webp](adventures/bosses/01IO009.webp) | 10% | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01IO009-full.png) |
| 드레이븐 | [01NX020.webp](adventures/bosses/01NX020.webp) | 92% | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01NX020-full.png) |
| 이즈리얼 / 타락한 이즈리얼 | [01PZ036.webp](adventures/bosses/01PZ036.webp) | 12% | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set1/ko_kr/img/cards/01PZ036-full.png) |
| 갱플랭크 | [02BW032.webp](adventures/bosses/02BW032.webp) | 55% | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set2/ko_kr/img/cards/02BW032-full.png) |
| 피즈 | [02BW046.webp](adventures/bosses/02BW046.webp) | 50% | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set2/ko_kr/img/cards/02BW046-full.png) |
| 룰루 | [03IO002.webp](adventures/bosses/03IO002.webp) | 65% | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set3/ko_kr/img/cards/03IO002-full.png) |
| 갈리오 | [05DE009.webp](adventures/bosses/05DE009.webp) | 75% | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set5/ko_kr/img/cards/05DE009-full.png) |
| 나가카보로스 | [06BW011.webp](adventures/bosses/06BW011.webp) | 50% | [Riot Data Dragon](https://dd.b.pvp.net/7_12_0/set6/ko_kr/img/cards/06BW011-full.png) |
