import {
  ChampionGuide,
  guideMetadata,
} from "@/app/champions/_components/champion-guide";
import { publishedGuides } from "@/app/published-guides";
import { loadGuide } from "@/app/champions/load-guide";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return Object.values(publishedGuides).map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const { profile, guide } = await loadGuide(slug);
  return guideMetadata(profile, guide);
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <ChampionGuide {...await loadGuide(slug)} />;
}
