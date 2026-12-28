"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { SiteHeader } from "@/app/_components/site-header";
import { SiteFooter } from "@/app/_components/site-footer";
import { useUi } from "@/app/_components/locale";
import { championThumbnail, regionLogo } from "@/app/catalog";
import { localPath } from "@/app/ui";
import zoe from "@/content/adventures/zoe.json";
import styles from "./world-map.module.css";

const targonHash = "#" + zoe.region.toLowerCase();
const isTargon = () => location.hash === targonHash;
const initialMap = () => false;
function subscribe(change: () => void) {
  window.addEventListener("hashchange", change);
  return () => window.removeEventListener("hashchange", change);
}
const origin = { x: 0, y: 0 };

// 지도 경계 밖으로 움직인 거리는 다음 드래그에 더하지 않는다.
function pan(value: number, delta: number, min: number, max: number) {
  if (min > max) return 0;
  const clamp = (n: number) => Math.max(min, Math.min(n, max));
  return clamp(clamp(value) + delta);
}

function cameraAxis(
  anchor: number,
  zoom: number,
  shift: string,
  offset: number,
  unit: "cqw" | "cqh",
) {
  const start = -anchor - (100 - anchor) * zoom;
  const end = anchor * (zoom - 1);
  return `clamp(calc(${start}% + 50${unit}), calc(${-anchor}% + ${shift} + ${offset}px), calc(${end}% - 50${unit}))`;
}

export default function WorldMap() {
  const { en, t } = useUi();
  const lang = en ? "en" : "ko";
  const focused = useSyncExternalStore(subscribe, isTargon, initialMap);
  const [zoom, setZoom] = useState(1);
  const [near, setNear] = useState(true);
  const [offset, setOffset] = useState(origin);
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);

  const terrain = useRef<HTMLDivElement>(null);
  const boss = useRef<HTMLAnchorElement>(null);
  const region = useRef<HTMLAnchorElement>(null);
  const previousFocus = useRef(focused);
  useEffect(() => {
    if (previousFocus.current === focused) return;
    previousFocus.current = focused;

    const pin = focused ? boss : region;
    pin.current?.focus({ preventScroll: true });
  }, [focused]);
  useEffect(() => {
    if (!focused) return;
    function exit(event: KeyboardEvent) {
      if (event.key === "Escape" && !event.defaultPrevented) {
        reset();
        window.location.hash = "world";
      }
    }
    const restore = () => setNear(true);
    window.addEventListener("hashchange", restore);
    window.addEventListener("keydown", exit);
    return () => {
      window.removeEventListener("keydown", exit);
      window.removeEventListener("hashchange", restore);
    };
  }, [focused]);
  const title = en ? "World map" : "월드맵";
  const targon = en ? "Targon" : "타곤";
  function reset() {
    setOffset(origin);
    setZoom(1);
    setNear(true);
  }
  function changeZoom(next: number) {
    setOffset(origin);
    setZoom(next);
  }
  const centered = zoom > 1;
  const scale = focused ? (near ? 4.6 : 2.7) : zoom;
  return (
    <div className="catalog-shell @container/adventure">
      <a
        href="#main"
        className="sr-only game-button px-4 py-2 focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
      >
        {t("skip")}
      </a>
      <SiteHeader active="adventures" onReset={reset} />
      <main
        id="main"
        className={styles.world}
        data-focused={focused}
        data-near={near}
      >
        <div
          className={styles.viewport}
          data-zoomed={zoom > 1}
          onPointerDown={(event) => {
            if (
              focused ||
              event.button !== 0 ||
              (event.target as Element).closest("a,button")
            )
              return;
            event.currentTarget.dataset.dragging = "true";
            drag.current = {
              x: event.clientX,
              y: event.clientY,
              id: event.pointerId,
            };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            const start = drag.current;
            if (start?.id !== event.pointerId || !terrain.current) return;
            const { width, height } =
              event.currentTarget.parentElement!.getBoundingClientRect();
            const size = terrain.current.offsetWidth * zoom;
            const dx = event.clientX - start.x;
            const dy = event.clientY - start.y;
            start.x = event.clientX;
            start.y = event.clientY;
            const anchorX = width * (centered ? 0.5 : 0.41);
            const anchorY = centered
              ? height / 2
              : Math.min(height * 0.84, height - 126);
            setOffset((previous) => ({
              x: pan(
                previous.x,
                dx,
                width - anchorX - size * 0.6,
                size * 0.4 - anchorX,
              ),
              y: pan(
                previous.y,
                dy,
                height - anchorY - size * 0.31,
                size * 0.69 - anchorY,
              ),
            }));
          }}
          onLostPointerCapture={(event) => {
            delete event.currentTarget.dataset.dragging;
            drag.current = null;
          }}
        >
          <div
            ref={terrain}
            className={styles.terrain}
            style={{
              translate: focused
                ? "-40% calc(-69% - 7cqh)"
                : `${cameraAxis(40, zoom, centered ? "0px" : "-9cqw", offset.x, "cqw")} ${cameraAxis(69, zoom, centered ? "0px" : "min(34cqh, 50cqh - 126px)", offset.y, "cqh")}`,
            }}
          >
            <div className={styles.land} style={{ scale }}>
              <div className={styles.aura} />
            </div>
            <div
              className={styles.mist}
              style={{ scale: Math.min(scale, 2) }}
              aria-hidden="true"
            />
            {!focused && (
              <a
                href={targonHash}
                ref={region}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible"))
                    setOffset(origin);
                }}
                className={styles.region}
              >
                <span className={styles.crest}>
                  <Image
                    unoptimized
                    width={56}
                    height={56}
                    src={regionLogo(zoe.region)}
                    alt=""
                  />
                </span>
                <span className={styles.caption}>
                  <strong>{targon}</strong>
                  <span className="sr-only">
                    {en ? "Zoe" : "조이"} ★ {zoe.stars}
                  </span>
                </span>
              </a>
            )}
          </div>
          {focused && (
            <div className={styles.summit}>
              <div className={styles.mountain} />
              <Link
                ref={boss}
                href={localPath("/adventures/" + zoe.slug, en)}
                className={styles.boss}
              >
                <span className={styles.pin}>
                  <Image
                    src={championThumbnail(zoe.boss, 240)}
                    alt=""
                    width={90}
                    height={90}
                    unoptimized
                  />
                  <span className={styles.rank}>
                    <span className="sr-only">{en ? "Stars" : "별 등급"}</span>
                    {zoe.stars}
                  </span>
                </span>
                <span className={styles.caption}>
                  <strong>{en ? "Zoe" : "조이"}</strong>
                  <span>{zoe.name[lang]}</span>
                </span>
              </Link>
            </div>
          )}
        </div>
        <div className={styles.heading}>
          {focused && (
            <a
              href="#world"
              aria-label={en ? "Back to world map" : "월드맵으로 돌아가기"}
              onClick={reset}
            >
              <Image
                src="/lor/maps/worldmaphud_backbutton_icon.webp"
                alt=""
                width={18}
                height={22}
                unoptimized
              />
            </a>
          )}
          <Image
            src="/lor/maps/maplayericon_hard.webp"
            alt=""
            width={52}
            height={52}
            unoptimized
          />
          <div>
            <span>{zoe.campaign[lang]}</span>
            <h1>{focused ? targon : title}</h1>
          </div>
        </div>
        <div className={styles.controls}>
          <span className="sr-only" role="status">
            {en ? "Map zoom" : "지도 배율"} {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            aria-label={en ? "Zoom in" : "확대"}
            aria-disabled={focused ? near : zoom >= 2.5}
            onClick={() =>
              focused ? setNear(true) : zoom < 2.5 && changeZoom(zoom + 0.5)
            }
          >
            <Image
              src="/lor/maps/zoom_plus.webp"
              alt=""
              width={16}
              height={17}
              unoptimized
            />
          </button>
          <button
            type="button"
            aria-label={en ? "Zoom out" : "축소"}
            aria-disabled={!focused && zoom <= 1}
            onClick={() => {
              if (!focused) {
                if (zoom > 1) changeZoom(zoom - 0.5);
              } else if (near) {
                setNear(false);
              } else {
                changeZoom(2);
                window.location.hash = "world";
              }
            }}
          >
            <Image
              src="/lor/maps/zoom_minus.webp"
              alt=""
              width={16}
              height={4}
              unoptimized
            />
          </button>
          <button
            type="button"
            aria-label={en ? "Reset map" : "지도 초기화"}
            onClick={() => {
              reset();
              if (focused) window.location.hash = "world";
            }}
          >
            <Image
              src="/lor/maps/hud_findadventure_128x128.webp"
              alt=""
              width={20}
              height={20}
              unoptimized
            />
          </button>
        </div>
        <div className={styles.bottom}>
          <Link
            href={localPath("/adventures/" + zoe.slug, en)}
            className={styles.shortcut}
          >
            <Image
              unoptimized
              src={championThumbnail(zoe.boss, 240)}
              alt=""
              width={68}
              height={68}
            />
            <span>
              <strong>
                {en ? "Zoe" : "조이"} <small>★ {zoe.stars}</small>
              </strong>
              {en ? "View guide and rewards" : "공략과 보상 보기"}
            </span>
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
