"use client";
import { useUi } from "@/app/_components/locale";

import { useId, type ReactNode, type Ref } from "react";

type Props = {
  ref: Ref<HTMLDialogElement>;
  title: string;
  onClose?: () => void;
  widthClass?: string;
  children: ReactNode;
};

export function Dialog({
  ref,
  title,
  onClose,
  widthClass = "w-[min(92vw,420px)]",
  children,
}: Props) {
  const { t } = useUi();
  const titleId = useId();
  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          e.currentTarget.close();
        }
      }}
      className={`fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain border-2 border-[#ceaa66] bg-linear-145 from-[#243551] to-[#101720] p-0 text-base text-inherit shadow-[0_12px_60px_#0009] backdrop:bg-[#02060bbb] ${widthClass}`}
    >
      <div className="relative p-5">
        <h2
          id={titleId}
          className="me-9 mb-4 text-xl font-bold text-balance text-[#edbc64]"
        >
          {title}
        </h2>
        <form method="dialog">
          <button
            className="absolute top-2 end-2 grid size-11 place-items-center text-muted transition-colors duration-150 hover:text-title"
            aria-label={t("close")}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              className="size-4"
            >
              <path
                d="m4 4 8 8M12 4l-8 8"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </form>
        {children}
      </div>
    </dialog>
  );
}
