
import Image from "next/image"
import Link from "next/link"
import { Instagram, Linkedin } from "lucide-react"


const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Events", href: "/events" },
  { name: "Contact", href: "/contact" },
  { name: "Donate", href: "/donate" },
]

const socialLinks = [
  { name: "Instagram", href: "https://instagram.com/uh-dsa", icon: Instagram },
  { name: "LinkedIn", href: "https://linkedin.com/company/dsauh", icon: Linkedin },
  
]

export function Footer() {
  return (
    <footer className="bg-dsa-charcoal text-white">
      <div className="container mx-auto px-4">
        {/* Top row: Logo (left) + Nav (right) */}
        <div className="flex flex-col items-center justify-between gap-6 border-b border-white/10 md:flex-row">
          <div className = "flex flex-col">
            <Link href="/" className="flex items-center gap-3 pt-7">
              <Image
                src="/dsalogo2.png"
                alt="Dialogue Student Association"
                width={160}
                height={40}
                className="h-17 w-auto"
                priority
              />
            </Link>
            <p className = "pt-3 pb-3">University of Houston</p>
          </div>

          <nav className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-white">
            {navLinks.map((item, i) => (
              <div key={item.name} className="flex items-center">
                <Link
                  href={item.href}
                  className="transition-colors hover:text-dsa-red focus:text-white focus:outline-none focus:ring-2 focus:ring-dsa-red focus:ring-offset-2 focus:ring-offset-dsa-charcoal"
                >
                  {item.name}
                </Link>
                {/* vertical divider between items, not after last */}
                {i < navLinks.length - 1 && (
                  <span className="mx-4 inline-block h-4 w-px bg-white/20" />
                )}
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom row: Social (left) + Copyright (right) */}
        <div className="flex flex-col items-center justify-between gap-6 py-6 md:flex-row">
          <div className="flex items-center gap-6">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <Link
                key={name}
                href={href}
                aria-label={name}
                className="text-gray-300 transition-colors hover:text-dsa-red focus:text-white focus:outline-none focus:ring-2 focus:ring-dsa-red focus:ring-offset-2 focus:ring-offset-dsa-charcoal"
              >
                <Icon className="h-5 w-5" />
              </Link>
            ))}
          </div>

          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Dialogue Student Association.
          </p>
        </div>
      </div>
    </footer>
  )
}
