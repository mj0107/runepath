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
  const icon = region ? regionIcons[region] : undefined;
  return roster.filter(
    (c) =>
      (!region || (icon ? c.icons.includes(icon) : c.region === region)) &&
      normalize(c.name).includes(term),
  );
}

export function parseCatalogParams(params: Pick<URLSearchParams, "get">) {
  const rawRegion = params.get("region") ?? "";
  const region = rawRegion in regionIcons ? rawRegion : "";
  const query = params.get("q") ?? "";
  return { query, region };
}

export function buildCatalogUrl(
  query: string,
  region: string,
  currentSearch = "",
) {
  const params = new URLSearchParams(currentSearch);
  if (region && region in regionIcons) {
    params.set("region", region);
  } else {
    params.delete("region");
  }
  const trimmed = query.trim();
  if (trimmed) {
    params.set("q", trimmed);
  } else {
    params.delete("q");
  }
  const qs = params.toString();
  return qs ? `/?${qs}` : "/";
}

export function guideUrl(champion: Champion) {
  return champion.post
    ? `https://gall.dcinside.com/mgallery/board/view/?id=legendsofruneterra&no=${champion.post}`
    : `https://wiki.leagueoflegends.com/en-us/LoR:${champion.wiki}/PoC`;
}
