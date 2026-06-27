import Image from "next/image";

export default function BrandStory() {
  return (
    <section id="about" className="bg-black py-8 px-4">
      <div className="max-w-xl mx-auto text-center">
        <div className="inline-block bg-white p-4 mb-6">
          <div className="relative w-28 h-12">
            <Image src="/logo-light.jpeg" alt="BRAMZ" fill className="object-contain" />
          </div>
        </div>
        <h2 className="font-display font-bold text-white uppercase tracking-[-0.02em] text-xl sm:text-2xl mb-5">
          À propos de BRAMZ
        </h2>
        <div className="text-[#AAA] text-sm leading-relaxed space-y-3">
          <p>
            BRAMZ est une marque algérienne née d&apos;une conviction simple :<br />
            le vêtement doit parler avant que tu ouvres la bouche.
          </p>
          <p>
            Pas de fioritures. Pas de bruit.<br />
            Des T-shirts qui portent quelque chose — un pays, une fierté, une attitude.
          </p>
          <p className="text-white font-semibold">Fait ici. Porté partout.</p>
          <p className="font-display text-xl text-white mt-3">بْرَامْز</p>
        </div>
      </div>
    </section>
  );
}
