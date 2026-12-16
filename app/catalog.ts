import champions from "./champions.json";
import regions from "./regions.json";

export const currentPatch = "7.12";
export const roster = champions;
export type Champion = (typeof champions)[number];
export const regionIcons: Record<string, string> = regions;

export const championThumbnail = (id: string, width: 384 | 640) =>
  `/lor/champions/${width}/${id}.webp`;
export const regionLogo = (icon: string) => `/lor/regions/${icon}.png`;

const normalize = (value: string) => value.replace(/[\s:：]/g, "");

export function filterChampions(query: string, region: string) {
  const term = normalize(query);
  return roster.filter(
    (c) => (!region || c.region === region) && normalize(c.name).includes(term),
  );
}

export function guideUrl(champion: Champion) {
  return champion.post
    ? `https://gall.dcinside.com/mgallery/board/view/?id=legendsofruneterra&no=${champion.post}`
    : `https://wiki.leagueoflegends.com/en-us/LoR:${champion.wiki}/PoC`;
}
