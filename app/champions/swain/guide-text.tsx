"use client";
import { GuideText as SharedGuideText } from "@/app/_components/guide-text";
import { createGlossary } from "@/content/glossary";
import cards from "@/content/guides/swain/cards.json";

const glossary = createGlossary(cards, {
  "까마귀 군대": "스웨인의 까마귀 군대",
});

export function GuideText({ text }: { text: string }) {
  return <SharedGuideText text={text} glossary={glossary} />;
}
