"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";

interface Props {
  open: boolean;
  title?: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  open,
  title = "Confirmer la suppression",
  message,
  confirmLabel = "Supprimer",
  onConfirm,
  onCancel,
}: Props) {
  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onCancel(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onCancel}
      />

      {/* Panel */}
      <div className="relative z-10 w-full max-w-sm border border-[#222] bg-[#0A0A0A] p-6 space-y-5">
        {/* Icon + title */}
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-9 h-9 border border-[#FF4444]/30 flex items-center justify-center text-[#FF4444]">
            <AlertTriangle size={16} />
          </div>
          <div>
            <h2 className="font-display font-bold text-white uppercase tracking-[-0.02em] text-sm">
              {title}
            </h2>
            <p className="text-[#AAA] text-xs mt-1 leading-relaxed">{message}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 justify-end">
          <button
            onClick={onCancel}
            className="h-9 px-4 text-xs font-semibold uppercase tracking-wider border border-[#222] text-[#555] hover:text-white hover:border-[#555] transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={() => { onConfirm(); }}
            className="h-9 px-4 text-xs font-semibold uppercase tracking-wider bg-[#FF4444] text-white hover:bg-[#CC2222] transition-colors"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
