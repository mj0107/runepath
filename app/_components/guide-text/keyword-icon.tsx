import { useUi } from "../locale";
import { createGlossary } from "@/content/glossary";

const koGlossary = createGlossary();
const enGlossary = createGlossary({}, {}, [], true);
export function useCommon() {
  return useUi().en ? enGlossary : koGlossary;
}

const icons: Record<string, string> = {
  밀착: "Attach.png",
  조율: "Attune.svg",
  증강: "Augment.png",
  함정: "Autoplay.svg",
  보호막: "Barrier.svg",
  즉발: "Burst.svg",
  구속: "Capture.svg",
  도전자: "Challenger.svg",
  저주: "Curse.png",
  해오름: "Daybreak.png",
  불사: "Deathless.png",
  "추가 공격": "DoubleStrike.png",
  흡수: "Drain.svg",
  "포착 불가": "Elusive.svg",
  각성: "Enlightened.svg",
  하루살이: "Ephemeral.svg",
  장비: "Equipment.png",
  진화: "Evolve.png",
  신속: "Fast.svg",
  운명: "Fated.png",
  공포: "Fearsome.svg",
  일회용: "Fleeting.svg",
  몰입: "Focus.png",
  위엄: "Formidable.png",
  동상: "Frostbite.svg",
  분노: "Fury.png",
  우울: "Gloom.png",
  신성: "Hallowed.png",
  여파: "Impact.png",
  기원: "Invoke.png",
  명소: "LandmarkVisualOnly.png",
  "최후의 숨결": "LastBreath.svg",
  "레벨 업": "LevelUp.svg",
  잠복: "Lurker.svg",
  슬쩍: "Nab.png",
  어스름: "Nightfall.png",
  압도: "Overwhelm.svg",
  선제공격: "QuickStrike.png",
  귀환: "Recall.svg",
  재생: "Regeneration.svg",
  정찰: "Scout.png",
  "날카로운 시야": "Sharpsight.png",
  침묵: "Silenced.png",
  스킬: "Skill.svg",
  "주문 방어막": "SpellShield.png",
  영혼: "Spirit.png",
  기절: "Stun.svg",
  강인함: "Tough.svg",
  "약점 노출": "Vulnerable.png",
  "넥서스 타격": "NexusStrike.svg",
  소멸: "Obliterate.svg",
  결집: "Rally.png",
  타격: "Strike.svg",
};

for (const file of Object.values(icons)) {
  const keyword = file.split(".")[0].replace(/([a-z])([A-Z])/g, "$1 $2");
  icons[keyword] = file;
}
Object.assign(icons, {
  "Quick Attack": "QuickStrike.png",
  Landmark: "LandmarkVisualOnly.png",
  SpellShield: "SpellShield.png",
  Lurk: "Lurker.svg",
  Silence: "Silenced.png",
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
