import type { ReactNode, Ref } from "react";

type Props = {
  ref: Ref<HTMLDialogElement>;
  title: string;
  children: ReactNode;
};

export function Dialog({ ref, title, children }: Props) {
  return (
    <dialog
      ref={ref}
      aria-label={title}
      className="fixed inset-0 m-auto w-[min(92vw,420px)] overflow-y-auto overscroll-contain border-2 border-[#ceaa66] bg-linear-145 from-[#243551] to-[#101720] p-5 text-[15px] text-inherit shadow-[0_12px_60px_#0009] backdrop:bg-[#02060bbb]"
    >
      <form method="dialog">
        <h2 className="me-9 mb-4 text-xl font-bold text-[#edbc64]">{title}</h2>
        <button
          className="absolute top-2 end-2 size-11 text-2xl"
          aria-label="닫기"
        >
          ×
        </button>
        {children}
      </form>
    </dialog>
  );
}
