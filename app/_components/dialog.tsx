import type { ReactNode, Ref } from "react";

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
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      className={`fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain border-2 border-[#ceaa66] bg-linear-145 from-[#243551] to-[#101720] p-5 text-[0.9375rem] text-inherit shadow-[0_12px_60px_#0009] backdrop:bg-[#02060bbb] ${widthClass}`}
    >
      <form method="dialog">
        <h2 className="me-9 mb-4 text-xl font-bold text-balance text-[#edbc64]">
          {title}
        </h2>
        <button
          className="absolute top-2 end-2 grid size-11 place-items-center text-2xl leading-none"
          aria-label="대화상자 닫기"
        >
          ×
        </button>
        {children}
      </form>
    </dialog>
  );
}
