"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { LayoutDashboard, Package, ShoppingBag, MessageSquare, Tag, LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

const links = [
  { href: "/admin",           label: "Dashboard",  icon: LayoutDashboard },
  { href: "/admin/produits",  label: "Produits",   icon: Package },
  { href: "/admin/commandes", label: "Commandes",  icon: ShoppingBag },
  { href: "/admin/offres",    label: "Offres",     icon: Tag },
  { href: "/admin/feedbacks", label: "Feedbacks",  icon: MessageSquare },
];

export default function AdminSidebar() {
  const path = usePathname();

  const isActive = (href: string) =>
    path === href || (href !== "/admin" && path.startsWith(href));

  return (
    <>
      {/* ── Desktop sidebar ── */}
      <aside className="hidden md:flex w-56 flex-shrink-0 bg-[#0A0A0A] border-r border-[#222] flex-col min-h-screen">
        <div className="p-6 border-b border-[#222]">
          <div className="relative h-8 w-28">
            <Image src="/logo-dark.jpeg" alt="BRAMZ" fill className="object-contain object-left" />
          </div>
          <p className="text-[#555] text-[10px] uppercase tracking-widest mt-2">Admin</p>
        </div>

        <nav className="flex-1 py-4">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-6 py-3 text-xs font-semibold uppercase tracking-wider transition-colors ${
                isActive(href) ? "text-white bg-[#111]" : "text-[#555] hover:text-white hover:bg-[#111]"
              }`}
            >
              <Icon size={15} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-[#222]">
          <button
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
            className="flex items-center gap-3 w-full text-xs font-semibold uppercase tracking-wider text-[#555] hover:text-[#FF4444] transition-colors px-2 py-2"
          >
            <LogOut size={15} />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* ── Mobile top bar ── */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-40 h-12 bg-[#0A0A0A] border-b border-[#222] flex items-center justify-between px-4">
        <div className="relative h-7 w-24">
          <Image src="/logo-dark.jpeg" alt="BRAMZ" fill className="object-contain object-left" />
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="text-[#555] hover:text-[#FF4444] transition-colors"
          aria-label="Déconnexion"
        >
          <LogOut size={16} />
        </button>
      </header>

      {/* ── Mobile bottom nav ── */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0A0A0A] border-t border-[#222] flex items-stretch">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2.5 transition-colors ${
              isActive(href) ? "text-white" : "text-[#444] hover:text-white"
            }`}
          >
            <Icon size={18} />
            <span className="text-[9px] font-semibold uppercase tracking-wider leading-none">
              {label}
            </span>
          </Link>
        ))}
      </nav>
    </>
  );
}
