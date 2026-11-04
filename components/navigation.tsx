"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navigationItems = [
  { name: "About", href: "/about" },
  { name: "Contact & Join", href: "/contact" },
];

export function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${scrolled ? "border-black/10 bg-white/95 shadow-[0_1px_18px_rgba(0,0,0,0.05)] backdrop-blur-xl" : "border-black/[0.06] bg-white/90 backdrop-blur-xl"}`}>
      <div className="site-container flex h-[76px] items-center justify-between">
        <Link href="/" className="group flex items-center gap-3" aria-label="Dialogue Student Association home">
          <span className="flex size-10 items-center justify-center rounded-full bg-[#f4efec] transition group-hover:bg-[#ede4df]">
            <Image src="/dsa-logo.png" alt="" width={29} height={29} className="size-7 object-contain" priority />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold tracking-[-0.02em] text-[#181716]">Dialogue Student Association</span>
            <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8a8580]">University of Houston</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navigationItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link key={item.name} href={item.href} aria-current={active ? "page" : undefined} className={`rounded-full px-4 py-2 text-sm font-medium transition ${active ? "bg-[#f4f1ee] text-dsa-red" : "text-[#4e4b48] hover:bg-[#f7f5f2] hover:text-[#171717]"}`}>
                {item.name}
              </Link>
            );
          })}
          <Button asChild size="sm" className="ml-3 rounded-full bg-dsa-red px-5 font-semibold text-white shadow-none hover:bg-[#a90d27]">
            <Link href="/donate">Support DSA</Link>
          </Button>
        </nav>

        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="rounded-full" aria-label="Open menu"><Menu className="size-5" /></Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[88vw] max-w-sm border-l-black/10 bg-[#f8f6f3] p-0">
            <div className="flex h-full flex-col px-7 pb-8 pt-24">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#99928c]">Navigate</p>
              <nav className="mt-8 flex flex-col" aria-label="Mobile navigation">
                <Link href="/" onClick={() => setIsOpen(false)} className="border-b border-black/10 py-5 text-2xl font-semibold tracking-[-0.03em]">Home</Link>
                {navigationItems.map((item) => (
                  <Link key={item.name} href={item.href} onClick={() => setIsOpen(false)} className="border-b border-black/10 py-5 text-2xl font-semibold tracking-[-0.03em]">{item.name}</Link>
                ))}
              </nav>
              <Button asChild className="mt-8 rounded-full bg-dsa-red py-6 font-semibold"><Link href="/donate" onClick={() => setIsOpen(false)}>Support DSA</Link></Button>
              <p className="mt-auto text-sm leading-6 text-[#827c76]">Building bridges through dialogue at the University of Houston.</p>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
