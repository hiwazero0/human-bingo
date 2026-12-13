"use client";

import { CameraIcon, ImageIcon } from "@/components/Icons";
import { Modal } from "@/components/Modal";
import { PROMPTS, type BingoPhoto, type PhotoSource } from "@/types/bingo";

interface PhotoModalProps {
  index: number;
  photo: BingoPhoto;
  onChangePhoto: (index: number, source: PhotoSource) => void;
  onClose: () => void;
}

export function PhotoModal({
  index,
  photo,
  onChangePhoto,
  onClose,
}: PhotoModalProps) {
  return (
    <Modal onClose={onClose} title={PROMPTS[index]}>
      {/* eslint-disable-next-line @next/next/no-img-element -- local data URL */}
      <img
        alt={`Selfie for: ${PROMPTS[index]}`}
        className="aspect-square w-full rounded-2xl bg-slate-100 object-cover"
        src={photo.dataUrl}
      />
      <div className="mt-4 grid gap-3">
        <button
          className="btn-primary"
          onClick={() => onChangePhoto(index, "camera")}
          type="button"
        >
          <CameraIcon />
          Retake Selfie
        </button>
        <button
          className="btn-secondary"
          onClick={() => onChangePhoto(index, "library")}
          type="button"
        >
          <ImageIcon />
          Replace from Photos
        </button>
      </div>
    </Modal>
  );
}
