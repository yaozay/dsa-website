import Link from "next/link"
import { Instagram, Linkedin } from "lucide-react"

/*
const quickLinks = [
  { name: "About", href: "/about" },
  { name: "Events", href: "/events" },
  { name: "Contact", href: "/contact" },
  { name: "Donate", href: "/donate" },

]
*/
const socialLinks = [
  {
    name: "Instagram",
    href: "https://instagram.com/uh-dsa",
    icon: Instagram,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/company/dsauh",
    icon: Linkedin,
  },

]

export function Footer() {
  return (
    <footer className="bg-dsa-charcoal text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Organization Info */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-dsa-red">Dialogue Student Association</h3>
              <p className="text-sm text-gray-300">University of Houston</p>
            </div>
            <p className="mb-4 text-sm text-gray-300 leading-relaxed">
              Building bridges through dialogue, community service, and leadership development. Join our student-led
              community for meaningful conversations and positive impact.
            </p>
            <div className="text-sm text-gray-300">
              <p className="mb-1">
                <strong>Email:</strong> dsauh@uh.edu
              </p>
            </div>
          </div>
          {/*
          {/* Quick Links */}
          {/*
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-300 transition-colors hover:text-white focus:text-white focus:outline-none focus:ring-2 focus:ring-dsa-red focus:ring-offset-2 focus:ring-offset-dsa-charcoal"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          /*
          }

          {/* Social Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">Follow Us</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    className="text-gray-300 transition-colors hover:text-white focus:text-white focus:outline-none focus:ring-2 focus:ring-dsa-red focus:ring-offset-2 focus:ring-offset-dsa-charcoal"
                    aria-label={social.name}
                  >
                    <Icon className="h-5 w-5" />
                  </Link>
                )
              })}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 border-t border-gray-600 pt-8">
          <div className="flex flex-col items-center justify-between space-y-4 text-sm text-gray-400 md:flex-row md:space-y-0">
            <p>© {new Date().getFullYear()} Dialogue Student Association. All rights reserved.</p>
            <p className="text-center md:text-right">
              DSA is a registered student organization. Views expressed are those of the organization and not the
              university.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
