import Link from "next/link";
import Image from "next/image";
function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-black mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <div className="relative h-10 w-36">
            <Image src="/logo-dark.jpeg" alt="BRAMZ" fill className="object-contain object-left" />
          </div>
          <p className="text-[#555] text-sm leading-relaxed">
            Fait en Algérie. Porté partout.
          </p>
          <div className="flex items-center gap-4">
            <a href={process.env.NEXT_PUBLIC_INSTAGRAM || "#"} target="_blank" rel="noopener noreferrer" aria-label="Instagram BRAMZ" className="text-[#555] hover:text-white transition-colors">
              <InstagramIcon />
            </a>
            <a href={process.env.NEXT_PUBLIC_TIKTOK || "#"} target="_blank" rel="noopener noreferrer" aria-label="TikTok BRAMZ" className="text-[#555] hover:text-white transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.3a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V9.08a8.21 8.21 0 0 0 4.82 1.56V7.18a4.85 4.85 0 0 1-1.05-.49z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-3">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-[#555] mb-1">Navigation</h3>
          <Link href="/boutique" className="text-sm text-[#AAA] hover:text-white transition-colors">Boutique</Link>
          <Link href="/#about"   className="text-sm text-[#AAA] hover:text-white transition-colors">À Propos</Link>
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-3">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-[#555] mb-1">Contact</h3>
          <a href={`tel:${process.env.NEXT_PUBLIC_PHONE}`} className="text-sm text-[#AAA] hover:text-white transition-colors">
            {process.env.NEXT_PUBLIC_PHONE || "+213 XX XX XX XX"}
          </a>
        </div>
      </div>
      <div className="border-t border-[#111] py-4 text-center text-xs text-[#555]">
        © 2025 BRAMZ — بْرَامْز
      </div>
    </footer>
  );
}
