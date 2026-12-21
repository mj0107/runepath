import { regionIcons } from "./catalog";

export function regionName(region: string) {
  const icon = regionIcons[region] ?? region;
  return icon === "PiltoverZaun"
    ? "Piltover & Zaun"
    : icon.replace(/([a-z])([A-Z])/g, "$1 $2");
}
export function localPath(path: string, en: boolean) {
  return en ? "/en" + path.replace(/^\/(?=\?|$)/, "") : path;
}
