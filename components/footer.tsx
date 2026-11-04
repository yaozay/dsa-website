import Image from "next/image";
import Link from "next/link";
import { Instagram, Linkedin, Mail } from "lucide-react";
import { SiGroupme } from "react-icons/si";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Contact & Join", href: "/contact" },
  { name: "Donate", href: "/donate" },
];

const socialLinks = [
  { name: "Instagram", href: "https://instagram.com/uh_dsa", icon: Instagram },
  { name: "LinkedIn", href: "https://linkedin.com/in/uhdsa", icon: Linkedin },
  { name: "GroupMe", href: "https://groupme.com/join_group/104271311/WYwXCI9J", icon: SiGroupme },
  { name: "Email", href: "mailto:uhdsaclub@gmail.com", icon: Mail },
];

export function Footer() {
  return (
    <footer className="bg-[#171716] text-white">
      <div className="site-container py-14 sm:py-16">
        <div className="grid gap-12 border-b border-white/10 pb-12 lg:grid-cols-[1.35fr_0.65fr_0.65fr]">
          <div className="max-w-md">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-full bg-white"><Image src="/dsa-logo.png" alt="" width={30} height={30} className="size-8 object-contain" /></span>
              <span>
                <span className="block text-sm font-semibold">Dialogue Student Association</span>
                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">University of Houston</span>
              </span>
            </Link>
            <p className="mt-6 text-sm leading-7 text-white/55">A student-led community creating meaningful connection through dialogue, service, and collaboration.</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">Explore</p>
            <nav className="mt-5 flex flex-col gap-3" aria-label="Footer navigation">
              {navLinks.map((link) => <Link key={link.href} href={link.href} className="text-sm text-white/70 transition hover:text-white">{link.name}</Link>)}
            </nav>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">Connect</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <Link key={social.name} href={social.href} target={social.href.startsWith("http") ? "_blank" : undefined} rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined} aria-label={social.name} className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/65 transition hover:border-white/35 hover:bg-white/10 hover:text-white"><Icon className="size-4" /></Link>
                );
              })}
            </div>
            <Link href="mailto:uhdsaclub@gmail.com" className="mt-5 block text-sm text-white/55 transition hover:text-white">uhdsaclub@gmail.com</Link>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-7 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Dialogue Student Association.</p>
          <p>Student-led at the University of Houston.</p>
        </div>
      </div>
    </footer>
  );
}
