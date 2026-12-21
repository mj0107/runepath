import { useUi } from "@/app/_components/locale";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import type { Profile, Sky } from "@/content/guides/types";

// 정사각형 버튼이 겹치지 않도록 두 축 중 더 멀리 떨어진 거리를 사용한다.
function nodeSpacing(
  nodes: Pick<Sky["nodes"][number], "position">[],
  width: number,
) {
  let gap = width;
  for (const [i, { position: a }] of nodes.entries()) {
    if (!a) continue;
    for (const { position: b } of nodes.slice(i + 1)) {
      if (b)
        gap = Math.min(
          gap,
          Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])),
        );
    }
  }
  return gap / width;
}

export function ConstellationMap({
  sky,
  slug,
  viewport,
  selected,
  select,
}: {
  sky: Sky;
  slug: string;
  viewport: Profile["viewport"];
  selected: number;
  select: (index: number) => void;
}) {
  const { en: english } = useUi();
  const { nodes, powers } = sky;
  // 이미지와 노드를 같은 좌표계에 두고 바깥쪽 버튼의 선택 테두리까지 확보한다.
  const landmarks = sky.reference?.landmarks ?? [];
  const [x, y, w, h] = landmarks.length
    ? [0, sky.height, sky.width, sky.height]
    : viewport;
  const points = [
    ...nodes,
    ...landmarks.map(({ position: [cx, cy] }) => ({
      position: [cx, sky.height - cy] as const,
    })),
  ];
  const margin = w * 0.07;
  let left = x,
    top = y,
    right = x + w,
    bottom = y - h;
  for (const { position } of points) {
    if (!position) continue;
    left = Math.min(left, position[0] - margin);
    right = Math.max(right, position[0] + margin);
    top = Math.max(top, position[1] + margin);
    bottom = Math.min(bottom, position[1] - margin);
  }
  const width = right - left;
  const height = top - bottom;
  const spacing = nodeSpacing(points, width);
  const mapped = nodes.filter((n) => n.position).length;
  const hasMap =
    spacing > 0 &&
    (sky.reference ? mapped + landmarks.length > 0 : mapped === nodes.length);

  const minWidth = Math.ceil(28 / spacing);
  const panel = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const [overflowX, setOverflowX] = useState(false);
  const [overflowY, setOverflowY] = useState(false);
  const overflow = overflowX || overflowY;
  useLayoutEffect(() => {
    const el = panel.current;
    if (!el || !hasMap) return;
    function align() {
      if (!el) return;
      setOverflowX(el.scrollWidth > el.clientWidth);
      setOverflowY(el.scrollHeight > el.clientHeight);
      const active = el.querySelector<HTMLElement>(
        'button[aria-pressed="true"]',
      );
      if (!active) return;
      const bounds = el.getBoundingClientRect(),
        rect = active.getBoundingClientRect();
      if (rect.left < bounds.left + 4 || rect.right > bounds.right - 4)
        el.scrollLeft +=
          rect.left - bounds.left + (rect.width - el.clientWidth) / 2;
      if (rect.top < bounds.top + 4 || rect.bottom > bounds.bottom - 4)
        el.scrollTop +=
          rect.top - bounds.top + (rect.height - el.clientHeight) / 2;
    }
    align();
    const observer = new ResizeObserver(align);
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMap, selected]);
  return (
    <div className="min-w-0">
      {hasMap && overflow && (
        <p className="mb-2 text-sm text-muted">
          {english ? "Drag to move the map." : "지도를 끌어서 이동하세요."}
        </p>
      )}
      <div
        ref={panel}
        role={hasMap ? "region" : undefined}
        aria-label={
          hasMap ? (english ? "Constellation map" : "별자리 지도") : undefined
        }
        tabIndex={overflow ? 0 : undefined}
        className={[
          "thin-scrollbar overflow-auto focus-visible:outline-2 focus-visible:outline-title",
          hasMap && "max-h-[55dvh]",
          overflowX && "overscroll-x-contain",
          overflowY && "overscroll-y-contain",
          overflow && "cursor-grab active:cursor-grabbing",
        ]
          .filter(Boolean)
          .join(" ")}
        onPointerDown={(e) => {
          if (
            !overflow ||
            e.pointerType !== "mouse" ||
            e.button !== 0 ||
            (e.target as HTMLElement).closest("button")
          )
            return;
          const el = e.currentTarget;
          el.setPointerCapture(e.pointerId);
          drag.current = {
            x: e.clientX + el.scrollLeft,
            y: e.clientY + el.scrollTop,
          };
        }}
        onPointerMove={(e) => {
          if (!drag.current || !e.currentTarget.hasPointerCapture(e.pointerId))
            return;
          e.currentTarget.scrollLeft = drag.current.x - e.clientX;
          e.currentTarget.scrollTop = drag.current.y - e.clientY;
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
      >
        <div
          style={{
            aspectRatio: width + "/" + height,
            minWidth: hasMap ? minWidth : undefined,
          }}
          className="relative overflow-hidden border border-edge/65 bg-[radial-gradient(ellipse_at_bottom,#51132c,#170f21_75%)]"
        >
          {!hasMap && (
            <div className="grid h-full place-content-center justify-items-center px-4 py-5 text-center text-balance">
              <p className="text-lg font-bold text-heading">
                {english ? "Map coming soon" : "별자리 지도 준비 중"}
              </p>
              <p className="mt-2 text-sm text-muted">
                {english
                  ? "Select a star below to see its effect and unlock cost."
                  : "목록에서 별 능력과 해금 비용을 확인하세요."}
              </p>
            </div>
          )}
          {hasMap && sky.reference && (
            <>
              {sky.reference.art && (
                <svg
                  aria-hidden="true"
                  viewBox={sky.reference.artViewBox ?? "0 0 2048 1024"}
                  preserveAspectRatio="xMidYMid slice"
                  className="pointer-events-none absolute inset-0 size-full opacity-80"
                  style={
                    sky.reference.dimArt
                      ? { filter: "brightness(0.6)" }
                      : undefined
                  }
                >
                  <image
                    href={sky.reference.art}
                    width="2048"
                    height="1024"
                    clipPath={
                      sky.reference.overlayPath
                        ? `url(#${slug}-art-base)`
                        : undefined
                    }
                  />
                  {sky.reference.overlayPath && (
                    <>
                      {/* 반투명 원화에서도 이전 연결선이 비치지 않도록 먼저 잘라낸다. */}
                      <clipPath id={`${slug}-art-base`}>
                        <path
                          clipRule="evenodd"
                          d={`M0 0H2048V1024H0Z ${sky.reference.overlayPath}`}
                        />
                      </clipPath>
                      <clipPath id={`${slug}-art-overlay`}>
                        <path d={sky.reference.overlayPath} />
                      </clipPath>
                      <g clipPath={`url(#${slug}-art-overlay)`}>
                        <image
                          href={sky.reference.art}
                          x={slug === "kindred" ? -12 : 0}
                          y="12"
                          width="2048"
                          height="1024"
                        />
                      </g>
                    </>
                  )}
                </svg>
              )}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full stroke-accent/80 stroke-[1.5]"
                viewBox={`${left} ${sky.height - top} ${width} ${height}`}
                preserveAspectRatio="none"
              >
                {sky.reference.lines.map(([[x1, y1], [x2, y2]], i) => (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
              </svg>
              {landmarks.map(({ label, position: [cx, cy] }) => (
                <span
                  key={label}
                  className="pointer-events-none absolute grid size-6 -translate-1/2 place-items-center rounded-full border border-sky-200 bg-sky-950 text-sm font-bold text-sky-100"
                  style={{
                    left: (100 * (cx - left)) / width + "%",
                    top: (100 * (top - sky.height + cy)) / height + "%",
                  }}
                >
                  {label}
                </span>
              ))}
            </>
          )}
          {hasMap && !sky.reference && (
            <Image
              src={`/lor/constellations/${slug}.webp`}
              alt=""
              unoptimized
              loading="eager"
              width={sky.width}
              height={sky.height}
              draggable={false}
              className="pointer-events-none absolute max-w-none opacity-80"
              style={{
                left: (-100 * left) / width + "%",
                top: (100 * (top - sky.height)) / height + "%",
                width: (100 * sky.width) / width + "%",
              }}
            />
          )}
          {hasMap &&
            nodes.map(
              ({ position, name, category }, i) =>
                position && (
                  <button
                    key={i}
                    type="button"
                    style={{
                      left: (100 * (position[0] - left)) / width + "%",
                      top: (100 * (top - position[1])) / height + "%",
                      width: `min(44px, ${100 * Math.min(0.09, spacing * 0.88)}%)`,
                    }}
                    id={i < powers.length ? `star-power-${i + 1}` : undefined}
                    aria-label={
                      (i < powers.length
                        ? i + 1 + (english ? "-star " : "성 ")
                        : "") + name
                    }
                    aria-pressed={i === selected}
                    onClick={() => select(i)}
                    className="group absolute grid aspect-square -translate-1/2 place-items-center rounded-full min-h-6 min-w-6"
                  >
                    {i < powers.length ? (
                      <span className="grid size-full place-items-center rounded-full border border-[#ffdc86] bg-[#251621] text-sm font-bold text-[#ffdf94] shadow-[0_0_12px_#ffc456] transition-[background-color,color,box-shadow] duration-150 ease-out group-hover:bg-[#3a2334] group-hover:text-title group-aria-pressed:bg-[#ffda86] group-aria-pressed:text-black group-aria-pressed:ring-2 group-aria-pressed:ring-white">
                        {i + 1}
                      </span>
                    ) : (
                      <span
                        className={`size-1/3 rotate-45 border border-white shadow-[0_0_12px_white] transition-transform duration-150 ease-out motion-safe:group-hover:scale-125 group-aria-pressed:outline-2 group-aria-pressed:outline-offset-4 group-aria-pressed:outline-white ${category === "Celestial" ? "bg-sky-300" : "bg-amber-200"}`}
                      />
                    )}
                  </button>
                ),
            )}
        </div>
      </div>
    </div>
  );
}
