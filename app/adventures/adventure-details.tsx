"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export function AdventureDetails({
  title,
  count,
  children,
}: {
  title: string;
  count: number;
  children: ReactNode;
}) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const userToggledRef = useRef(false);

  useEffect(() => {
    const el = detailsRef.current;
    if (!el) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    el.open = mq.matches;
    const onChange = (event: MediaQueryListEvent) => {
      if (!userToggledRef.current) el.open = event.matches;
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <details
      ref={detailsRef}
      className="group border-t border-ornament/40 pt-3"
    >
      <summary
        onClick={() => {
          userToggledRef.current = true;
        }}
        className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-2 text-base font-bold text-heading hover:text-title [&::-webkit-details-marker]:hidden"
      >
        <span>
          {title}{" "}
          <span className="text-sm font-semibold text-muted tabular-nums">
            ({count})
          </span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className="size-4 shrink-0 text-accent transition-transform duration-150 group-open:rotate-180"
        />
      </summary>
      <div className="pt-2">{children}</div>
    </details>
  );
}
