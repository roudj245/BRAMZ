import { COMING_SOON_ITEMS } from "@/lib/coming-soon";

export default function ComingSoonSection() {
  return (
    <section className="bg-black py-10 px-4 border-t border-[#111]">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display font-bold text-white uppercase tracking-[-0.02em] text-2xl sm:text-3xl mb-6">
          Prochainement
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#111]">
          {COMING_SOON_ITEMS.map((item) => (
            <div
              key={item.id}
              className="relative bg-[#0A0A0A] aspect-[3/4] flex flex-col items-center justify-center text-center p-8 overflow-hidden"
            >
              {/* Blur overlay */}
              <div className="absolute inset-0 bg-black/70" />
              <div className="relative z-10 space-y-3">
                <span className="text-[#555] text-xs uppercase tracking-widest">{item.hint}</span>
                <h3 className="font-display font-bold text-white text-xl sm:text-2xl uppercase tracking-wider">
                  {item.label}
                </h3>
                <p className="text-[#AAA] text-sm">{item.sublabel}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
