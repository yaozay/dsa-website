import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Donate - Dialogue Student Association - UH",
  description:
    "Support DSA's mission of fostering dialogue, community service, and leadership development at the University of Houston.",
}

export default function DonatePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-dsa-red to-dsa-red/80 text-white py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl font-bold mb-6 lg:text-6xl">Support Our Mission</h1>
              <p className="text-xl leading-relaxed lg:text-2xl mb-8">
                Your donation helps us build bridges through dialogue, service, and leadership development at UH.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Button asChild size="lg" className="bg-white text-dsa-red hover:bg-white/90">
                  <Link href="#donate-now">Donate Now</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-dsa-red bg-transparent"
                >
                  <Link href="#impact">See Our Impact</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
