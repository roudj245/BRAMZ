interface Offer { id: string; label: string; minQuantity: number; discountRate: number; productId: string | null; }

export default function OffersSection({ offers }: { offers: Offer[] }) {
  if (!offers.length) return null;

  return (
    <section className="bg-black py-10 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#555] mb-2">
            Promotions
          </p>
          <h2 className="font-display font-bold text-white uppercase tracking-[-0.02em] text-2xl sm:text-3xl">
            Offres en cours
          </h2>
        </div>

        {/* Cards */}
        <div className={`grid gap-4 ${offers.length === 1 ? "grid-cols-1 max-w-sm mx-auto" : "grid-cols-1 sm:grid-cols-2"}`}>
          {offers.map((offer) => {
            const pct = Math.round(offer.discountRate * 100);
            return (
              <div
                key={offer.id}
                className="group relative border border-[#222] hover:border-white transition-all duration-300 overflow-hidden cursor-default"
              >
                {/* Background fill on hover */}
                <div className="absolute inset-0 bg-white scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-300" />

                <div className="relative z-10 p-6 sm:p-8 flex flex-col gap-3">
                  {/* Badge */}
                  <span className="self-start text-[9px] font-bold uppercase tracking-[0.25em] text-[#555] group-hover:text-[#999] transition-colors border border-[#333] group-hover:border-[#AAA] px-2 py-0.5">
                    Promo active
                  </span>

                  {/* Big percentage */}
                  <div className="flex items-end gap-1 leading-none">
                    <span className="font-display font-bold text-6xl sm:text-7xl text-white group-hover:text-black transition-colors tracking-tighter">
                      -{pct}
                    </span>
                    <span className="font-display font-bold text-2xl text-white group-hover:text-black transition-colors mb-2">
                      %
                    </span>
                  </div>

                  {/* Label */}
                  <p className="text-[#AAA] group-hover:text-[#444] transition-colors text-sm leading-relaxed">
                    {offer.label}
                  </p>

                  {/* Threshold + scope */}
                  <div className="flex items-center gap-2 pt-1">
                    <span className="w-5 h-px bg-[#333] group-hover:bg-[#999] transition-colors" />
                    <span className="text-[11px] uppercase tracking-widest text-[#555] group-hover:text-[#777] transition-colors">
                      {offer.productId ? "Produit sélectionné · " : ""}Dès {offer.minQuantity} article{offer.minQuantity > 1 ? "s" : ""}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
