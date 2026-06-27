"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { loginAction } from "./actions";

export default function AdminLoginPage() {
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [error,    setError]    = useState("");
  const [pending,  startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    startTransition(async () => {
      const result = await loginAction(email, password);
      if (result?.error) setError(result.error);
    });
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="flex justify-center mb-10">
          <div className="relative h-12 w-40">
            <Image src="/logo-dark.jpeg" alt="BRAMZ" fill className="object-contain" priority />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-widest text-[#555]">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
              disabled={pending}
              className="bg-[#111] border border-[#222] focus:border-white text-white text-sm h-11 px-4 focus:outline-none transition-colors disabled:opacity-50"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-widest text-[#555]">
              Mot de passe
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              disabled={pending}
              className="bg-[#111] border border-[#222] focus:border-white text-white text-sm h-11 px-4 focus:outline-none transition-colors disabled:opacity-50"
            />
          </div>

          {error && (
            <p className="text-[#FF4444] text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="w-full h-11 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-[#DDD] transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2"
          >
            {pending ? "Connexion…" : "Se connecter"}
          </button>
        </form>
      </div>
    </div>
  );
}
