import { ChampionGuide } from "@/app/champions/_components/champion-guide";
import { publishedGuides } from "@/app/published-guides";
import { englishMetadata } from "../../i18n";
import { champion, loadGuide } from "../data";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return Object.values(publishedGuides).map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const { name, id } = champion(slug);
  return englishMetadata(
    "/champions/" + slug,
    name + " guide",
    `Find ${name}’s mulligan, strategy, constellation, relic builds and recommended powers in The Path of Champions.`,
    id,
  );
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <ChampionGuide en {...await loadGuide(slug)} />;
}
