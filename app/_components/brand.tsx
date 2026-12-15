import Image from "next/image";

export function Brand() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5">
      <Image
        src="/runepath.svg"
        alt=""
        width={40}
        height={40}
        unoptimized
        className="size-[1.38em]"
      />
      <span className="bg-linear-to-b from-[#fff1be] via-[#f0ca80] to-[#c99447] bg-clip-text pb-1 font-serif leading-none font-bold tracking-tight text-transparent forced-colors:text-current">
        runepath
      </span>
    </span>
  );
}
