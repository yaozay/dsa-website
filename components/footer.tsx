import Image from "next/image"
import Link from "next/link"
import { Instagram, Linkedin, Mail } from "lucide-react"
import { SiGroupme } from "react-icons/si"

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Events", href: "/events" },
  { name: "Contact", href: "/contact" },
  { name: "Donate", href: "/donate" },
]

const socialLinks = [
  { name: "Instagram", href: "https://instagram.com/uh_dsa", icon: Instagram },
  { name: "LinkedIn", href: "https://linkedin.com/in/uhdsa", icon: Linkedin },
  { name: "GroupMe", href: "https://groupme.com/join_group/104271311/WYwXCI9J", icon: SiGroupme },
  { name: "Email", href: "mailto:uhdsaclub@gmail.com", icon: Mail },
]

export function Footer() {
  return (
    <footer className="bg-dsa-charcoal text-white">
      <div className="container mx-auto px-4">
        {/* Top: Logo row */}
        <div className="flex flex-col items-center justify-center gap-2 border-b border-white/10 py-6 md:flex-row md:justify-between md:gap-6">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/dsalogo2.png"
              alt="Dialogue Student Association"
              width={160}
              height={40}
              className="h-12 w-auto md:h-16"
              priority
            />
          </Link>
          <p className="text-sm text-gray-300 md:ml-4 md:pt-0">University of Houston</p>
        </div>

        {/* Middle: Nav links row */}
        <nav
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-4 text-sm text-white md:justify-end md:gap-x-8"
          aria-label="Footer navigation"
        >
          {navLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="transition-colors hover:text-dsa-red focus:text-white focus:outline-none focus:ring-2 focus:ring-dsa-red focus:ring-offset-2 focus:ring-offset-dsa-charcoal"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Bottom: Social + copyright */}
        <div className="flex flex-col items-center justify-between gap-4 py-6 md:flex-row md:gap-6">
          <div className="flex items-center gap-5 md:gap-7">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <Link
                key={name}
                href={href}
                aria-label={name}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-2 text-gray-300 transition-colors hover:text-dsa-red focus:text-white focus:outline-none focus:ring-2 focus:ring-dsa-red focus:ring-offset-2 focus:ring-offset-dsa-charcoal"
              >
                <Icon className="h-5 w-5" />
              </Link>
            ))}
          </div>

          <p className="text-center text-xs text-gray-400 md:text-right">
            © {new Date().getFullYear()} Dialogue Student Association.
          </p>
        </div>
      </div>
    </footer>
  )
}
