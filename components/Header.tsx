"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import MobileNav from "@/components/MobileNav";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

const navItems = [
  { label: "Beranda", href: "/" },
  { label: "Tentang Kami", href: "/about" },
  { label: "Produk", href: "/produk" },
  { label: "Layanan", href: "/services" },
  { label: "Kontak", href: "/contact" },
];

const serviceLinks = [
  { label: "Service & Kalibrasi", href: "/services/service-kalibrasi" },
  { label: "Laboratory Information System", href: "/services/lis" },
  { label: "ARIYAN PACS", href: "/services/pacs" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 30);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed inset-x-0 top-3 md:top-4 z-50 flex justify-center w-full px-2 sm:px-4 lg:px-8">
      <header
        className={cn(
          "flex w-full max-w-7xl items-center justify-between gap-2 rounded-2xl border border-white/50 bg-white/80 px-3 py-2.5 sm:px-6 sm:py-3 shadow-lg shadow-black/5 backdrop-blur-xl transition-all duration-300 ease-out",
          scrolled ? "py-2 sm:py-2.5 bg-white/90 shadow-xl shadow-black/10" : ""
        )}
      >
        {/* Logo & Brand */}
        <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3 lg:shrink-0">
          <Image
            src="/images/logo-icon.png"
            alt="Logo PT Ariyan Medika Utama"
            width={38}
            height={38}
            className="h-7 w-7 shrink-0 object-contain sm:h-8 sm:w-8 lg:h-9 lg:w-9"
            priority
          />
          <span className="truncate text-sm font-bold tracking-tight text-ink-900 sm:text-base lg:text-[1.15rem]">
            PT Ariyan Medika Utama
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden gap-7 lg:flex xl:gap-9">
          {navItems.map((item) =>
            item.label === "Layanan" ? (
              <details key={item.href} className="group relative">
                <summary className="flex cursor-pointer list-none items-center gap-1 text-[0.925rem] font-medium text-ink-700/85 transition-colors hover:text-brand focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
                  Layanan <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                </summary>
                <div className="absolute left-1/2 top-full z-50 mt-5 w-72 -translate-x-1/2 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                  {serviceLinks.map((service) => (
                    <Link key={service.href} href={service.href} onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")} className="block rounded-xl px-4 py-3 text-sm font-medium text-ink-800 transition-colors hover:bg-sky-50 hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand">
                      {service.label}
                    </Link>
                  ))}
                </div>
              </details>
            ) : (
              <Link key={item.href} href={item.href} className="text-[0.925rem] font-medium text-ink-700/85 transition-colors hover:text-brand">
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Button */}
        <Button asChild className="hidden lg:inline-flex shrink-0 rounded-full px-6 h-10 font-semibold shadow-md shadow-brand/20">
          <a
            href="https://wa.me/6285719906608"
            target="_blank"
            rel="noopener noreferrer"
          >
            Hubungi Sales
          </a>
        </Button>

        {/* Mobile */}
        <MobileNav />
      </header>
    </div>
  );
}
