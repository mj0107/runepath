import { ArrowUpRight } from "lucide-react";
import { regionName } from "@/app/ui";

import { useUi } from "@/app/_components/locale";
import type { Ref } from "react";
import { guideUrl, type Champion } from "../catalog";
import { Dialog } from "./dialog";

type Props = { ref: Ref<HTMLDialogElement>; champion: Champion | null };
export function GuideDialog({ ref, champion }: Props) {
  const { en, t } = useUi();
  return (
    <Dialog ref={ref} title={champion?.name ?? t("guideInfo")}>
      {champion && (
        <div className="space-y-4 leading-relaxed break-keep">
          {champion.releasePatch && (
            <p>
              {t("patch")} {champion.releasePatch}
              {t("release")}
            </p>
          )}
          <p>
            {t("comingSoon")}{" "}
            {champion.post
              ? t("community") +
                (en ? regionName(champion.region) : champion.region) +
                t("communityEnd")
              : t("wiki")}{" "}
            {t("newWindow")}
          </p>
          <a
            className="game-button block p-3"
            href={guideUrl(champion)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {champion.post ? t("original") : t("wikiLink")}{" "}
            <ArrowUpRight aria-hidden="true" size="1em" className="inline-block shrink-0 align-middle" />
            <span className="sr-only"> {t("newTab")}</span>
          </a>
        </div>
      )}
    </Dialog>
  );
}
