"use client";

import { useEffect, useState } from "react";
import { useUi } from "@/app/_components/locale";
import { guideSections } from "@/content/beginner-guide";

export function BeginnerNav() {
  const { en, t } = useUi();
  const lang = en ? "en" : "ko";
  const lastId = guideSections[guideSections.length - 1].id;
  const [active, setActive] = useState<string>(guideSections[0].id);

  useEffect(() => {
    const targets = guideSections.map(({ id }) => document.getElementById(id));
    function update() {
      const last =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const visible = targets.filter(
        (el) => el && el.getBoundingClientRect().top <= window.innerHeight * 0.3,
      );
      setActive(last ? lastId : (visible.at(-1)?.id ?? guideSections[0].id));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [lastId]);

  return (
    <nav
      aria-label={t("beginnerContents")}
      className="flex gap-1 overflow-x-auto border-b border-[#d8b37644] bg-[#14151ff5] px-4 sm:px-6 lg:flex-col lg:border-0 lg:bg-transparent lg:px-0"
    >
      {guideSections.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={active === id ? "location" : undefined}
          className="group flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap px-2.5 py-2.5 text-sm font-semibold text-muted transition-colors duration-150 ease-out hover:text-white aria-[current=location]:text-[#ffdb90] lg:px-0 lg:py-3 lg:ps-5 lg:text-[0.9375rem]"
        >
          <span
            className="size-2 shrink-0 rotate-45 border border-current group-aria-[current=location]:bg-[#fabe54] group-aria-[current=location]:outline group-aria-[current=location]:outline-offset-2 group-aria-[current=location]:outline-[#d1a65d]"
            aria-hidden="true"
          />
          {label[lang]}
        </a>
      ))}
    </nav>
  );
}
