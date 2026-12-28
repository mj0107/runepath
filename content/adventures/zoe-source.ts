const sheet =
  "https://docs.google.com/spreadsheets/d/1QNAIPtq8JANIc9D16PAvMPxqMBljQY4FoatFgK47jLE/edit#gid=363884563";

// 2026-12-27 기준. 같은 유물 조합을 여러 번 기록한 이용자는 한 번만 센다.
export function zoeSource(players: number, stars: number, first: number, last = first) {
  return {
    title: "Google Sheets",
    url: `${sheet}&range=A${first}:F${last}`,
    zoeSample: { players, stars },
  };
}

export function zoePost(post: number) {
  return {
    title: "DCInside",
    url: `https://gall.dcinside.com/mgallery/board/view/?id=legendsofruneterra&no=${post}`,
  };
}

export const zoeCarapacePatch = {
  title: "Riot Games 7.12",
  url: "https://playruneterra.com/en-us/news/game-updates/7-12-patch-notes",
};
