import { useLayoutEffect, useRef } from "react";
import { Dialog } from "@/app/_components/dialog";
import type { RelicEntry } from "../helpers";
import { RelicDetailContent } from "./relic-detail";

export function RelicDialog({
  relic,
  relicNames,
  onClose,
}: {
  relic: RelicEntry;
  relicNames: Record<string, string>;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  return (
    <Dialog
      ref={dialogRef}
      title={relic.name}
      onClose={onClose}
      widthClass="w-[min(94vw,520px)]"
    >
      <RelicDetailContent relic={relic} relicNames={relicNames} hideTitle />
    </Dialog>
  );
}
