"use client";

import { useId, useLayoutEffect, useRef, type ReactNode } from "react";
import { CloseIcon } from "@/components/Icons";

interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
  /** Drawn over the whole screen, e.g. confetti. */
  overlay?: ReactNode;
}

/**
 * Open for as long as it is mounted. The native <dialog> provides the focus
 * trap, Escape to close, and focus restoration.
 */
export function Modal({ title, onClose, children, overlay }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      aria-labelledby={titleId}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 text-slate-900 backdrop:bg-slate-900/60"
      onClose={() => {
        // Close events arrive late. Ignore one from an unmounted dialog, or
        // from Strict Mode's close-and-reopen.
        if (dialogRef.current && !dialogRef.current.open) onClose();
      }}
      ref={dialogRef}
    >
      <div
        className="flex h-full items-center justify-center overflow-y-auto p-4"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <div className="m-auto w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl motion-safe:animate-panel-in">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-xl font-extrabold" id={titleId}>
              {title}
            </h2>
            <button
              aria-label="Close"
              className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
              onClick={onClose}
              type="button"
            >
              <CloseIcon />
            </button>
          </div>
          {children}
        </div>
      </div>
      {overlay}
    </dialog>
  );
}
