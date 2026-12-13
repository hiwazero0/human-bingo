"use client";

import { useCallback, useRef, useState, type ChangeEvent } from "react";
import { flushSync } from "react-dom";
import { BingoCell } from "@/components/BingoCell";
import { BoardPoster } from "@/components/BoardPoster";
import { CompletionModal } from "@/components/CompletionModal";
import {
  CloseIcon,
  DownloadIcon,
  ResetIcon,
  Spinner,
} from "@/components/Icons";
import { Modal } from "@/components/Modal";
import { PhotoModal } from "@/components/PhotoModal";
import { ProgressBar } from "@/components/ProgressBar";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { compressImage } from "@/lib/compressImage";
import { downloadBoard } from "@/lib/downloadBoard";
import {
  CELL_COUNT,
  EMPTY_BOARD,
  STORAGE_KEY,
  countPhotos,
  isBoardState,
  type BingoBoardState,
  type PhotoSource,
} from "@/types/bingo";

type OpenModal =
  | { type: "photo"; index: number }
  | { type: "reset" }
  | { type: "complete" }
  | null;

export function BingoBoard() {
  const {
    value: board,
    update: updateBoard,
    isLoaded,
    saveFailed,
  } = useLocalStorage<BingoBoardState>(STORAGE_KEY, EMPTY_BOARD, isBoardState);

  const [openModal, setOpenModal] = useState<OpenModal>(null);
  const [busyCells, setBusyCells] = useState<readonly number[]>([]);
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const posterRef = useRef<HTMLDivElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const libraryInputRef = useRef<HTMLInputElement>(null);
  const targetIndexRef = useRef<number | null>(null);
  // Incremented on reset, so a photo still processing cannot land on the new board.
  const gameRef = useRef(0);

  const completed = countPhotos(board);
  const isComplete = completed === CELL_COUNT;
  const closeModal = useCallback(() => setOpenModal(null), []);

  // Must run synchronously inside a tap, or browsers refuse to open the camera.
  const requestPhoto = useCallback((index: number, source: PhotoSource) => {
    const input =
      source === "camera" ? cameraInputRef.current : libraryInputRef.current;
    if (!input) return;
    // An open dialog makes the rest of the page inert, including this input, so
    // close it before the click.
    flushSync(() => {
      setError(null);
      setOpenModal(null);
    });
    targetIndexRef.current = index;
    input.value = ""; // Lets the same file be picked twice in a row.
    input.click();
  }, []);

  const handleSelect = useCallback(
    (index: number) => {
      if (board[index]) {
        setOpenModal({ type: "photo", index });
      } else {
        requestPhoto(index, "camera");
      }
    },
    [board, requestPhoto],
  );

  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    const index = targetIndexRef.current;
    if (!file || index === null) return; // The camera was cancelled.

    const game = gameRef.current;
    setBusyCells((cells) => [...cells, index]);
    try {
      const dataUrl = await compressImage(file);
      if (game !== gameRef.current) return;

      let countBefore = 0;
      const next = updateBoard((current) => {
        countBefore = countPhotos(current);
        return current.map((square, i) =>
          i === index ? { dataUrl, takenAt: Date.now() } : square,
        );
      });
      // Celebrate only when the last square fills, not on later retakes.
      if (countBefore < CELL_COUNT && countPhotos(next) === CELL_COUNT) {
        setOpenModal({ type: "complete" });
      }
    } catch {
      setError("That photo couldn't be read. Please try taking it again.");
    } finally {
      setBusyCells((cells) => cells.filter((cell) => cell !== index));
    }
  };

  const handleDownload = async () => {
    if (isDownloading) return;
    // The poster only exists while downloading, so mount it before capturing.
    flushSync(() => {
      setError(null);
      setIsDownloading(true);
    });
    try {
      if (!posterRef.current) throw new Error("The poster is not mounted.");
      await downloadBoard(posterRef.current);
    } catch {
      setError("The board image couldn't be created. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  const handleReset = () => {
    gameRef.current += 1;
    updateBoard(() => EMPTY_BOARD);
    setError(null);
    setOpenModal(null);
  };

  const openPhoto =
    openModal?.type === "photo" ? board[openModal.index] : undefined;

  return (
    <>
      <header className="mb-4 sm:mb-6">
        <div className="mb-5 text-center text-primary sm:mb-8">
          <p className="text-2xl font-bold sm:text-4xl">Year End Party</p>
          <h1 className="text-4xl font-black uppercase leading-tight tracking-wider sm:text-6xl">
            Human
            <br />
            Bingo
          </h1>
        </div>
        <div className="flex items-center gap-4 rounded-3xl bg-white p-4 shadow-card sm:p-6">
          <div className="min-w-0 flex-1">
            <ProgressBar completed={completed} total={CELL_COUNT} />
          </div>
          <button
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 active:scale-95 disabled:opacity-50"
            disabled={completed === 0 && busyCells.length === 0}
            onClick={() => setOpenModal({ type: "reset" })}
            type="button"
          >
            <ResetIcon className="h-4 w-4" />
            Reset Board
          </button>
        </div>
      </header>

      {error && (
        <div
          className="mb-4 flex items-center justify-between gap-2 rounded-2xl border border-red-200 bg-red-50 py-1 pl-4 pr-1 text-sm font-medium text-red-800"
          role="alert"
        >
          {error}
          <button
            aria-label="Dismiss message"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl hover:bg-red-100"
            onClick={() => setError(null)}
            type="button"
          >
            <CloseIcon />
          </button>
        </div>
      )}

      {saveFailed && (
        <p
          className="mb-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900"
          role="status"
        >
          This browser couldn&apos;t save your board. Keep this page open and
          download the board before you leave.
        </p>
      )}

      <div
        aria-busy={!isLoaded}
        aria-label="Bingo board, 4 by 4"
        className={`-mx-2 grid grid-cols-4 gap-2 p-2 transition-opacity sm:-mx-4 sm:gap-4 sm:p-4 ${
          isLoaded ? "" : "animate-pulse opacity-60"
        }`}
        role="group"
      >
        {board.map((photo, index) => (
          <BingoCell
            disabled={!isLoaded}
            index={index}
            isBusy={busyCells.includes(index)}
            key={index}
            onSelect={handleSelect}
            photo={photo}
          />
        ))}
      </div>

      <div className="mt-4 text-center">
        {isComplete && (
          <p className="mb-3 text-xl font-extrabold text-primary">
            Bingo Complete!
          </p>
        )}
        <button
          aria-busy={isDownloading}
          className="btn-primary w-full sm:w-auto"
          disabled={completed === 0 || isDownloading || busyCells.length > 0}
          onClick={handleDownload}
          type="button"
        >
          {isDownloading ? <Spinner /> : <DownloadIcon />}
          {isDownloading ? "Creating image…" : "Download Bingo Board"}
        </button>
        <p className="mx-auto mt-3 w-fit rounded-full bg-white/90 px-3 py-1 text-xs text-slate-600">
          Your selfies stay on this device.
        </p>
      </div>

      {isDownloading && <BoardPoster board={board} ref={posterRef} />}

      <input
        accept="image/*"
        aria-label="Take a selfie"
        capture="user"
        className="hidden"
        onChange={handleFile}
        ref={cameraInputRef}
        type="file"
      />
      <input
        accept="image/*"
        aria-label="Choose a photo"
        className="hidden"
        onChange={handleFile}
        ref={libraryInputRef}
        type="file"
      />

      {openModal?.type === "photo" && openPhoto && (
        <PhotoModal
          index={openModal.index}
          onChangePhoto={requestPhoto}
          onClose={closeModal}
          photo={openPhoto}
        />
      )}

      {openModal?.type === "reset" && (
        <Modal onClose={closeModal} title="Reset the board?">
          <p className="text-slate-600">
            This permanently deletes every selfie on your board.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <button
              className="btn-secondary"
              onClick={closeModal}
              type="button"
            >
              Cancel
            </button>
            <button className="btn-danger" onClick={handleReset} type="button">
              Reset
            </button>
          </div>
        </Modal>
      )}

      {openModal?.type === "complete" && (
        <CompletionModal
          error={error}
          isDownloading={isDownloading}
          onClose={closeModal}
          onDownload={handleDownload}
        />
      )}
    </>
  );
}
