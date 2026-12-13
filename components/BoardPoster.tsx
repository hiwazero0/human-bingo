import type { Ref } from "react";
import { EMPTY_STYLES } from "@/components/BingoCell";
import { CameraIcon } from "@/components/Icons";
import { PartyBackground } from "@/components/PartyBackground";
import { PROMPTS, type BingoBoardState } from "@/types/bingo";

interface BoardPosterProps {
  board: BingoBoardState;
  ref: Ref<HTMLDivElement>;
}

/**
 * The downloadable image: title, Christmas scene and board. It is rendered
 * off-screen at a fixed size, so avoid breakpoint classes here: the picture
 * must look the same whichever device creates it.
 */
export function BoardPoster({ board, ref }: BoardPosterProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-[-9999px] top-0"
    >
      <div
        className="relative isolate h-[1510px] w-[1080px] overflow-hidden bg-background"
        ref={ref}
      >
        <PartyBackground variant="poster" />

        <div className="whitespace-nowrap pt-[84px] text-center text-primary">
          <p className="text-[52px] font-bold leading-[64px]">Year End Party</p>
          <p className="text-[96px] font-black uppercase leading-[104px] tracking-wider">
            Human
            <br />
            Bingo
          </p>
        </div>

        <div className="absolute left-[120px] top-[400px] grid w-[840px] grid-cols-4 gap-6">
          {board.map((photo, index) => (
            <div
              className={`relative h-48 w-48 overflow-hidden rounded-3xl shadow-card ${
                photo
                  ? "bg-slate-200"
                  : `flex flex-col items-center justify-center gap-2 px-2 border-4 border-dashed ${EMPTY_STYLES[index % EMPTY_STYLES.length]}`
              }`}
              key={index}
            >
              {photo ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element -- local data URL */}
                  <img
                    alt=""
                    className="h-full w-full object-cover"
                    src={photo.dataUrl}
                  />
                  <p className="absolute inset-x-0 bottom-0 bg-black/60 px-2 py-1.5 text-center text-[16px] font-semibold leading-[20px] text-white">
                    {PROMPTS[index]}
                  </p>
                </>
              ) : (
                <>
                  <CameraIcon className="h-10 w-10" />
                  <p className="text-center text-[18px] font-semibold leading-[22px]">
                    {PROMPTS[index]}
                  </p>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
