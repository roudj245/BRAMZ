"use client";

import { useEffect, useState } from "react";
import { formatDate } from "@/lib/utils";
import { Trash2, Star, Eye, EyeOff } from "lucide-react";
import ConfirmDialog from "@/components/ui/ConfirmDialog";

interface Feedback {
  id: string;
  name: string;
  rating: number;
  message: string;
  isVisible: boolean | null;
  createdAt: string;
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={11} className={i < rating ? "text-white fill-white" : "text-[#333]"} />
      ))}
    </div>
  );
}

export default function AdminFeedbacksPage() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [loading,   setLoading]   = useState(true);
  const [toggling,  setToggling]  = useState<string | null>(null);
  const [deleteId,  setDeleteId]  = useState<string | null>(null);

  async function load() {
    const res = await fetch("/api/feedbacks/all");
    setFeedbacks(await res.json());
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function toggleVisible(f: Feedback) {
    setToggling(f.id);
    await fetch(`/api/feedbacks/${f.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isVisible: !f.isVisible }),
    });
    await load();
    setToggling(null);
  }

  async function handleDelete(id: string) {
    await fetch(`/api/feedbacks/${id}`, { method: "DELETE" });
    setDeleteId(null);
    await load();
  }

  const visible  = feedbacks.filter((f) => f.isVisible);
  const hidden   = feedbacks.filter((f) => !f.isVisible);

  return (
    <>
    <ConfirmDialog
      open={!!deleteId}
      message="Cet avis sera supprimé définitivement."
      onConfirm={() => deleteId && handleDelete(deleteId)}
      onCancel={() => setDeleteId(null)}
    />
    <div className="p-6 space-y-5 max-w-3xl">
      <div className="flex items-end justify-between">
        <h1 className="font-display font-bold text-white uppercase tracking-[-0.02em] text-2xl">
          Avis clients
        </h1>
        <div className="flex items-center gap-4 text-xs text-[#555]">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-[#33CC66]" />
            {visible.length} affiché{visible.length > 1 ? "s" : ""}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-[#333]" />
            {hidden.length} masqué{hidden.length > 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {/* Info banner */}
      <div className="border border-[#222] bg-[#0A0A0A] px-4 py-3 text-xs text-[#555] flex items-center gap-2">
        <Eye size={13} />
        Seuls les avis <span className="text-white mx-1">affichés</span> apparaissent sur le site. Cliquez sur le bouton pour basculer.
      </div>

      {loading ? (
        <div className="space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 bg-[#0A0A0A] animate-pulse" />
          ))}
        </div>
      ) : feedbacks.length === 0 ? (
        <div className="border border-[#222] py-16 text-center text-[#555] text-sm uppercase tracking-widest">
          Aucun avis reçu
        </div>
      ) : (
        <div className="border border-[#222] divide-y divide-[#111]">
          {feedbacks.map((f) => (
            <div
              key={f.id}
              className={`flex gap-4 px-4 py-4 transition-colors ${!f.isVisible ? "opacity-40" : ""}`}
            >
              {/* Visibility indicator bar */}
              <div className={`w-0.5 flex-shrink-0 self-stretch ${f.isVisible ? "bg-[#33CC66]" : "bg-[#222]"}`} />

              {/* Content */}
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-white text-sm font-semibold">{f.name}</span>
                  <Stars rating={f.rating} />
                  <span className="text-[#555] text-xs">{formatDate(f.createdAt)}</span>
                  {/* Status badge */}
                  <span className={`ml-auto text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 border ${
                    f.isVisible
                      ? "border-[#33CC66]/40 text-[#33CC66]"
                      : "border-[#333] text-[#555]"
                  }`}>
                    {f.isVisible ? "Affiché" : "Masqué"}
                  </span>
                </div>
                <p className="text-[#AAA] text-sm leading-relaxed">{f.message}</p>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2 flex-shrink-0 pt-0.5">
                <button
                  onClick={() => toggleVisible(f)}
                  disabled={toggling === f.id}
                  title={f.isVisible ? "Masquer du site" : "Afficher sur le site"}
                  className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1.5 border transition-colors disabled:opacity-50 ${
                    f.isVisible
                      ? "border-[#333] text-[#555] hover:border-[#FF4444] hover:text-[#FF4444]"
                      : "border-[#33CC66]/40 text-[#33CC66] hover:bg-[#33CC66] hover:text-black"
                  }`}
                >
                  {f.isVisible ? <EyeOff size={12} /> : <Eye size={12} />}
                  {f.isVisible ? "Masquer" : "Afficher"}
                </button>
                <button
                  onClick={() => setDeleteId(f.id)}
                  title="Supprimer"
                  className="flex items-center justify-center p-1.5 text-[#555] hover:text-[#FF4444] transition-colors"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
    </>
  );
}
