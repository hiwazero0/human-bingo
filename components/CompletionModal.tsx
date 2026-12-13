"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { DownloadIcon, Spinner } from "@/components/Icons";
import { Modal } from "@/components/Modal";
import { CELL_COUNT } from "@/types/bingo";

const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

interface CompletionModalProps {
  isDownloading: boolean;
  error: string | null;
  onDownload: () => void;
  onClose: () => void;
}

function Celebration() {
  const [size, setSize] = useState<{ width: number; height: number } | null>(
    null,
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const measure = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  if (!size) return null;

  return (
    <Confetti
      aria-hidden="true"
      colors={["#C8323C", "#2E7D4F", "#E5AE35", "#B4D0D9", "#FFFFFF"]}
      height={size.height}
      numberOfPieces={300}
      recycle={false}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
      width={size.width}
    />
  );
}

export function CompletionModal({
  isDownloading,
  error,
  onDownload,
  onClose,
}: CompletionModalProps) {
  return (
    <Modal
      onClose={onClose}
      overlay={<Celebration />}
      title="Bingo Complete!"
    >
      <p className="text-slate-600">
        You filled all {CELL_COUNT} squares. Save your board to keep and share
        it.
      </p>
      {error && (
        <p className="mt-3 text-sm font-semibold text-red-700" role="alert">
          {error}
        </p>
      )}
      <div className="mt-5 grid gap-3">
        <button
          aria-busy={isDownloading}
          className="btn-primary"
          disabled={isDownloading}
          onClick={onDownload}
          type="button"
        >
          {isDownloading ? <Spinner /> : <DownloadIcon />}
          {isDownloading ? "Creating image…" : "Download Bingo Board"}
        </button>
        <button className="btn-secondary" onClick={onClose} type="button">
          Back to Board
        </button>
      </div>
    </Modal>
  );
}
