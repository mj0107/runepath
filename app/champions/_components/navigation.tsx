"use client";
import { useUi } from "@/app/_components/locale";

import { useEffect, useState } from "react";

const baseSections = [
  ["overview", "개요"],
  ["constellation", "별자리"],
  ["relics", "유물"],
] as const;

const sectionsWithPowers = [...baseSections, ["powers", "능력"]] as const;

export function Contents({ hasPowers = false }: { hasPowers?: boolean }) {
  const { en, t } = useUi();
  const sections = hasPowers ? sectionsWithPowers : baseSections;
  const lastId = sections[sections.length - 1][0];
  const [active, setActive] = useState<string>("overview");
  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id));
    function update() {
      const last =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const visible = targets.filter(
        (el) =>
          el && el.getBoundingClientRect().top <= window.innerHeight * 0.3,
      );
      setActive(last ? lastId : (visible.at(-1)?.id ?? "overview"));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections, lastId]);
  return (
    <nav
      aria-label={t("contents")}
      className="flex overflow-x-auto @max-[20rem]/guide:gap-4 border-b border-[#d8b37644] bg-[#14151ff5] px-4 sm:px-6 lg:flex-col lg:gap-1 lg:border-0 lg:bg-transparent lg:px-0"
    >
      {sections.map(([id, label]) => (
        <a
          key={id}
          href={"#" + id}
          aria-current={active === id ? "location" : undefined}
          className="group flex min-h-11 flex-1 items-center justify-center gap-1.5 whitespace-nowrap py-2.5 text-sm font-semibold text-muted hover:text-white aria-[current=location]:text-[#ffdb90] sm:gap-3 lg:justify-start lg:py-4 lg:ps-5 lg:text-base"
        >
          <span
            className="size-2 shrink-0 rotate-45 border border-current group-aria-[current=location]:bg-[#fabe54] group-aria-[current=location]:outline group-aria-[current=location]:outline-offset-2 group-aria-[current=location]:outline-[#d1a65d]"
            aria-hidden
          />
          {en
            ? {
                overview: "Overview",
                constellation: "Stars",
                relics: "Relics",
                powers: "Powers",
              }[id]
            : label}
        </a>
      ))}
    </nav>
  );
}
