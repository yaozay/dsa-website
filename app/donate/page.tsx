import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Mail } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Donate - Dialogue Student Association - UH",
  description:
    "Support DSA's mission of fostering dialogue, community service, and leadership development at the University of Houston.",
}

const zelleEmail = "donate@dsa-uh.org" // temporary placeholder per request

export default function DonatePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main>
        {/* Hero Section (keep) */}
        <section className="bg-gradient-to-r from-dsa-red to-dsa-red/80 text-white min-h-[400px] flex items-center">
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
              </div>
            </div>
          </div>
        </section>

        {/* Enlarged Zelle box */}
        <section id="donate-now" className="py-20 bg-dsa-light-gray lg:py-28">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="rounded-3xl border-4 border-dashed border-dsa-red/50 bg-white p-10 text-center shadow-lg">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-dsa-red/10">
                  <Mail className="h-10 w-10 text-dsa-red" />
                </div>
                <h3 className="text-3xl font-bold text-dsa-charcoal">Donate via Zelle</h3>
                <p className="mt-4 text-lg text-muted-foreground">Send your donation to:</p>
                <p className="mt-5 text-2xl font-semibold tracking-wide">
                  <a href={`mailto:${zelleEmail}`} className="underline decoration-dsa-red/50 underline-offset-4">
                    {zelleEmail}
                  </a>
                </p>
              </div>
              <p className="mt-6 text-center text-sm text-muted-foreground">
                Prefer to give another way? <a href="#contact" className="underline">Contact us</a> and we’ll help.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}