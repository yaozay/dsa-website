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
    <header className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 ${scrolled ? "border-black/10 bg-[#fbfaf7]/95 backdrop-blur-xl" : "border-black/10 bg-[#fbfaf7]"}`}>
      <div className="site-container flex h-[72px] items-center justify-between">
        <Link href="/" className="group flex items-center gap-3" aria-label="Dialogue Student Association home">
          <span className="flex size-9 items-center justify-center">
            <Image src="/dsa-logo.png" alt="" width={29} height={29} className="size-7 object-contain" priority />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold tracking-[-0.02em] text-[#28231f]">Dialogue Student Association</span>
            <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8a8580]">University of Houston</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navigationItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link key={item.name} href={item.href} aria-current={active ? "page" : undefined} className={`border-b px-3 py-2 text-sm font-medium transition ${active ? "border-dsa-red text-dsa-red" : "border-transparent text-[#514b45] hover:border-black/20 hover:text-[#28231f]"}`}>
                {item.name}
              </Link>
            );
          })}
          <Button asChild size="sm" className="ml-4 rounded-md bg-dsa-red px-5 font-semibold text-white shadow-none hover:bg-[#a20d29]">
            <Link href="/donate">Support DSA</Link>
          </Button>
        </nav>

        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="rounded-md" aria-label="Open menu"><Menu className="size-5" /></Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[88vw] max-w-sm border-l-black/10 bg-[#f5eee5] p-0">
            <div className="flex h-full flex-col px-7 pb-8 pt-24">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#99928c]">Navigate</p>
              <nav className="mt-8 flex flex-col" aria-label="Mobile navigation">
                <Link href="/" onClick={() => setIsOpen(false)} className="border-b border-black/10 py-5 font-serif text-2xl">Home</Link>
                {navigationItems.map((item) => (
                  <Link key={item.name} href={item.href} onClick={() => setIsOpen(false)} className="border-b border-black/10 py-5 font-serif text-2xl">{item.name}</Link>
                ))}
              </nav>
              <Button asChild className="mt-8 rounded-md bg-dsa-red py-6 font-semibold"><Link href="/donate" onClick={() => setIsOpen(false)}>Support DSA</Link></Button>
              <p className="mt-auto text-sm leading-6 text-[#827c76]">Building bridges through dialogue at the University of Houston.</p>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
