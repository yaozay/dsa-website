"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image" // Import Image for the logo
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"

const navigationItems = [
  { name: "About Us", href: "/about" },
  { name: "Events", href: "/events" },
  { name: "Contact", href: "/contact" },
  { name: "Donate", href: "/donate" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-22"> {/* Increased height from h-16 to h-20 */}
        <div className="flex h-full items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/dsalogo.png" // Path to the logo in the public folder
              alt=""
              width={180}
              height={180}
              className=""
            />
          </Link>

         
          {/* Desktop Navigation */}
          <div className="hidden items-center md:flex">
            {navigationItems.map((item, index) => (
              <div key={item.name} className="flex items-center">
                <Link
                  href={item.href}
                  className="text-lg font-medium transition-colors hover:text-dsa-red focus:text-dsa-red focus:outline-none focus:ring-2 focus:ring-dsa-red focus:ring-offset-2"
                >
                  {item.name}
                </Link>
                {/* Add a vertical bar except after the last item */}
                {index < navigationItems.length - 1 && (
                  <span className="mx-4 h-6 w-px bg-gray-300"></span>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-4 mt-6">
                <div className="text-lg font-semibold text-dsa-red">Dialogue Student Association – UH</div>
                <div className="flex flex-col space-y-3">
                  {navigationItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="text-sm font-medium transition-colors hover:text-dsa-red focus:text-dsa-red focus:outline-none focus:ring-2 focus:ring-dsa-red focus:ring-offset-2 py-2"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}
