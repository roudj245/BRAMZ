"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { useToast } from "@/components/ui/Toast";
import { formatDate } from "@/lib/utils";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

interface Feedback { id: string; name: string; rating: number; message: string; createdAt: string | Date; }

function StarRating({ value, onChange }: { value: number; onChange?: (v: number) => void }) {
  return (
    <div className="flex gap-1">
      {[1,2,3,4,5].map((n) => (
        <button key={n} type="button" onClick={() => onChange?.(n)} aria-label={`${n} étoiles`}
          className={`transition-colors ${n <= value ? "text-white" : "text-[#333]"}`}>
          <Star size={18} fill={n <= value ? "currentColor" : "none"} />
        </button>
      ))}
    </div>
  );
}

export default function FeedbackSection({ feedbacks }: { feedbacks: Feedback[] }) {
  const { addToast } = useToast();
  const [name,    setName]    = useState("");
  const [rating,  setRating]  = useState(5);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [done,    setDone]    = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (message.length < 10) { addToast("Message trop court (min 10 caractères)", "error"); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/feedbacks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, rating, message }),
      });
      if (res.ok) { setDone(true); addToast("Merci pour votre avis !", "success"); }
      else addToast("Erreur, réessayez.", "error");
    } finally { setLoading(false); }
  }

  return (
    <section className="bg-black py-10 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Heading — always centered */}
        <div className="text-center mb-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#555] mb-2">
            Avis clients
          </p>
          <h2 className="font-display font-bold text-white uppercase tracking-[-0.02em] text-2xl sm:text-3xl">
            Ce qu&apos;ils en disent
          </h2>
        </div>

        {/* Testimonials grid — centered */}
        {feedbacks.length > 0 ? (
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {feedbacks.map((f) => (
              <div key={f.id} className="w-full sm:w-[calc(50%-6px)] lg:w-[calc(33.333%-8px)] border border-[#222] p-5 space-y-3 hover:border-[#444] transition-colors">
                <StarRating value={f.rating} />
                <p className="text-[#AAA] text-sm leading-relaxed">&ldquo;{f.message}&rdquo;</p>
                <div className="flex items-center justify-between pt-2 border-t border-[#1A1A1A]">
                  <span className="text-white text-xs font-semibold">{f.name}</span>
                  <span className="text-[#555] text-[11px]">{formatDate(f.createdAt)}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[#555] text-sm text-center mb-8">Soyez le premier à laisser un avis.</p>
        )}

        {/* Form — centered */}
        <div className="max-w-md mx-auto">
          <h3 className="font-display font-semibold text-white uppercase tracking-[0.2em] text-xs mb-4 text-center">
            Laisser un avis
          </h3>
          {done ? (
            <p className="text-[#33CC66] text-sm text-center">Merci ! Votre avis sera affiché prochainement.</p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <Input label="Votre nom" value={name} onChange={(e) => setName(e.target.value)} required />
              <div className="space-y-1.5">
                <label className="text-[10px] font-medium uppercase tracking-wider text-[#AAA]">Note</label>
                <StarRating value={rating} onChange={setRating} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-medium uppercase tracking-wider text-[#AAA]">Votre avis</label>
                <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={3} required
                  placeholder="Partagez votre expérience…"
                  className="bg-[#111] border border-[#222] focus:border-white text-white text-sm px-4 py-3 w-full resize-none focus:outline-none transition-colors placeholder:text-[#555]" />
              </div>
              <Button type="submit" loading={loading} className="w-full">Laisser un avis</Button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
