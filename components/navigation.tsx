"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X } from "lucide-react";

const navigationItems = [
  { name: "About", href: "/about" },
  { name: "Events", href: "/events" },
  { name: "Contact", href: "/contact" },
];

export function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "backdrop-blur bg-white/80 shadow-sm border-b border-neutral-200"
          : "backdrop-blur-sm bg-white/60 border-b border-transparent"
      }`}
      role="banner"
    >
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center group"
          aria-label="Go to homepage"
        >
          <div className="relative h-12 w-auto flex items-center">
            <Image
              src="/dsalogo.png"
              alt="Dialogue Student Association"
              width={140}
              height={140}
              priority
              className="transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav
          className="hidden md:flex items-center gap-2"
          aria-label="Main navigation"
        >
          {navigationItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative px-4 py-2 text-sm font-semibold tracking-wide rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-dsa-red/40 ${
                  active
                    ? "text-dsa-red"
                    : "text-neutral-700 hover:text-dsa-red"
                }`}
              >
                {item.name}
                {active && (
                  <span className="pointer-events-none absolute inset-x-2 -bottom-1 h-0.5 rounded-full bg-gradient-to-r from-dsa-red via-red-500 to-dsa-red" />
                )}
              </Link>
            );
          })}
          <div className="pl-2 ml-2 border-l border-neutral-300/60">
            <Button
              asChild
              size="sm"
              className="rounded-xl bg-dsa-red hover:bg-dsa-red/90 shadow-sm font-semibold"
            >
              <Link href="/donate">Donate</Link>
            </Button>
          </div>
        </nav>

        {/* Mobile */}
        <div className="md:hidden flex items-center">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                className="rounded-xl"
              >
                {isOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[320px] sm:w-[380px] p-0 backdrop-blur supports-[backdrop-filter]:bg-white/80 border-l border-neutral-200"
            >
              <div className="relative h-full flex flex-col">
                {/* Header */}
                <div className="p-6 border-b border-neutral-200/70 bg-white/80 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold tracking-wide text-dsa-red">
                      Dialogue Student Association
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Close menu"
                      onClick={() => setIsOpen(false)}
                      className="rounded-lg"
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
                {/* Links */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  <nav
                    className="flex flex-col gap-1"
                    aria-label="Mobile navigation"
                  >
                    {navigationItems.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={`group relative rounded-lg px-4 py-3 text-sm font-medium tracking-wide transition-colors ${
                            active
                              ? "bg-dsa-red/10 text-dsa-red"
                              : "hover:bg-dsa-red/5 text-neutral-700"
                          }`}
                        >
                          {item.name}
                          {active && (
                            <span className="absolute left-2 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-dsa-red" />
                          )}
                        </Link>
                      );
                    })}
                  </nav>
                  <div className="pt-2">
                    <Button
                      asChild
                      className="w-full rounded-xl bg-dsa-red hover:bg-dsa-red/90 font-semibold"
                      size="sm"
                      onClick={() => setIsOpen(false)}
                    >
                      <Link href="/donate">Donate</Link>
                    </Button>
                  </div>
                </div>
                {/* Footer small text */}
                <div className="p-4 text-center text-[11px] text-neutral-500 border-t border-neutral-200/70">
                  © {new Date().getFullYear()} DSA – All rights reserved
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
