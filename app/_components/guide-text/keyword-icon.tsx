import { useUi } from "../locale";
import { createGlossary } from "@/content/glossary";

const koGlossary = createGlossary();
const enGlossary = createGlossary({}, {}, [], true);
export function useCommon() {
  return useUi().en ? enGlossary : koGlossary;
}

const icons: Record<string, string> = {
  밀착: "Attach.webp",
  조율: "Attune.svg",
  증강: "Augment.webp",
  함정: "Autoplay.svg",
  보호막: "Barrier.svg",
  즉발: "Burst.svg",
  구속: "Capture.svg",
  도전자: "Challenger.svg",
  저주: "Curse.webp",
  해오름: "Daybreak.webp",
  불사: "Deathless.webp",
  "추가 공격": "DoubleStrike.webp",
  흡수: "Drain.svg",
  "포착 불가": "Elusive.svg",
  각성: "Enlightened.svg",
  하루살이: "Ephemeral.svg",
  장비: "Equipment.webp",
  진화: "Evolve.webp",
  신속: "Fast.svg",
  운명: "Fated.webp",
  공포: "Fearsome.svg",
  일회용: "Fleeting.svg",
  몰입: "Focus.webp",
  위엄: "Formidable.webp",
  동상: "Frostbite.svg",
  분노: "Fury.webp",
  우울: "Gloom.webp",
  신성: "Hallowed.webp",
  여파: "Impact.webp",
  기원: "Invoke.webp",
  명소: "LandmarkVisualOnly.webp",
  "최후의 숨결": "LastBreath.svg",
  "레벨 업": "LevelUp.svg",
  잠복: "Lurker.svg",
  슬쩍: "Nab.webp",
  어스름: "Nightfall.webp",
  압도: "Overwhelm.svg",
  선제공격: "QuickStrike.webp",
  귀환: "Recall.svg",
  재생: "Regeneration.svg",
  정찰: "Scout.webp",
  "날카로운 시야": "Sharpsight.webp",
  침묵: "Silenced.webp",
  스킬: "Skill.svg",
  "주문 방어막": "SpellShield.webp",
  영혼: "Spirit.webp",
  기절: "Stun.svg",
  강인함: "Tough.svg",
  "약점 노출": "Vulnerable.webp",
  "넥서스 타격": "NexusStrike.svg",
  소멸: "Obliterate.svg",
  결집: "Rally.webp",
  타격: "Strike.svg",
};

for (const file of Object.values(icons)) {
  const keyword = file.split(".")[0].replace(/([a-z])([A-Z])/g, "$1 $2");
  icons[keyword] = file;
}
Object.assign(icons, {
  "Quick Attack": "QuickStrike.webp",
  Landmark: "LandmarkVisualOnly.webp",
  SpellShield: "SpellShield.webp",
  Lurk: "Lurker.svg",
  Silence: "Silenced.webp",
});
export function KeywordIcon({ name }: { name: string }) {
  const file = icons[name];
  if (!file) return null;
  const url = `url("/lor/keywords/${file}") center / contain no-repeat`;
  return (
    <span
      aria-hidden="true"
      className="mr-[3px] inline-block size-[1em] align-[-0.12em]"
      style={{ background: url }}
    />
  );
}

// 유물 목록 버튼과 툴팁 안에서는 추가 버튼을 만들지 않는다.
export function EffectText({ text }: { text: string }) {
  const common = useCommon();
  return text.split(common.terms).map((part, index) =>
    common.entries.get(part)?.kind === "keyword" && icons[part] ? (
      <span key={index} className="whitespace-nowrap">
        <KeywordIcon name={part} />
        {part}
      </span>
    ) : (
      part
    ),
  );
}
