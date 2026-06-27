"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[80svh] bg-black px-4 py-10 text-center overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-[220px] sm:w-[300px] md:w-[380px] h-[90px] sm:h-[125px] md:h-[160px] mb-5"
      >
        <Image src="/logo-dark.jpeg" alt="BRAMZ بْرَامْز" fill className="object-contain" priority />
      </motion.div>

      <div className="w-10 h-px bg-[#333] mb-5" />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="space-y-1.5"
      >
        <h1 className="font-display font-bold text-white uppercase tracking-[0.15em] text-base sm:text-xl md:text-2xl">
          Fait en Algérie. Porté partout.
        </h1>
        <p className="text-[#AAA] text-[11px] sm:text-xs uppercase tracking-[0.12em]">
          T-shirts algériens — Livraison partout en Algérie
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="mt-6"
      >
        <Link
          href="/boutique"
          className="inline-flex items-center justify-center h-11 px-8 bg-white text-black font-display font-semibold uppercase tracking-widest text-xs border border-white hover:bg-black hover:text-white transition-all duration-200"
        >
          Découvrir
        </Link>
      </motion.div>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 animate-bounce text-[#333]">
        <ChevronDown size={16} />
      </div>
    </section>
  );
}
