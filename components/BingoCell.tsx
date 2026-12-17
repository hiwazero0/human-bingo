"use client";

import { memo } from "react";
import { CameraIcon, Spinner } from "@/components/Icons";
import { PROMPTS, type BingoSquare } from "@/types/bingo";

interface BingoCellProps {
  index: number;
  photo: BingoSquare;
  /** A photo for this square is being processed. */
  isBusy: boolean;
  disabled: boolean;
  onSelect: (index: number) => void;
}

export const EMPTY_STYLES = [
  "border-primary/40 bg-[#FCEBEB] text-[#9B1C28]",
  "border-secondary/60 bg-[#E8F3EB] text-[#1F5E3A]",
  "border-accent/60 bg-[#FDF3D9] text-[#7A5312]",
];

function BingoCellComponent({
  index,
  photo,
  isBusy,
  disabled,
  onSelect,
}: BingoCellProps) {
  const prompt = PROMPTS[index];
  const position = `Square ${index + 1}, ${prompt}`;
  const label = isBusy
    ? `${position}: adding photo`
    : photo
      ? `${position}: view or change selfie`
      : `${position}: take selfie`;

  return (
    <button
      aria-busy={isBusy}
      aria-label={label}
      className={`relative aspect-square w-full touch-manipulation overflow-hidden rounded-xl shadow-card transition-transform active:scale-95 sm:rounded-2xl ${
        photo
          ? "bg-slate-200"
          : `border-2 border-dashed ${EMPTY_STYLES[index % EMPTY_STYLES.length]}`
      }`}
      disabled={disabled || isBusy}
      onClick={() => onSelect(index)}
      type="button"
    >
      {photo ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element -- local data URL */}
          <img
            alt=""
            className="absolute inset-0 h-full w-full object-cover motion-safe:animate-photo-in"
            draggable={false}
            key={photo.takenAt}
            src={photo.dataUrl}
          />
          {/* Phone squares are too small for a caption; the photo dialog has it. */}
          <span className="absolute inset-x-0 bottom-0 hidden bg-black/60 px-1.5 py-1 text-center text-xs font-semibold leading-tight text-white sm:block">
            {prompt}
          </span>
        </>
      ) : (
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-1 p-1">
          {/* Hidden on phones to leave room for long prompts. */}
          <CameraIcon className="hidden h-7 w-7 shrink-0 sm:block" />
          <span className="text-center text-[9px] font-semibold leading-[1.15] min-[360px]:text-[10px] sm:text-sm sm:leading-tight">
            {prompt}
          </span>
        </span>
      )}
      {isBusy && (
        <span className="absolute inset-0 flex items-center justify-center bg-white/80 text-primary">
          <Spinner className="h-7 w-7" />
        </span>
      )}
    </button>
  );
}

export const BingoCell = memo(BingoCellComponent);
