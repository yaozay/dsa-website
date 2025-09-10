import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { DollarSign, CreditCard, Building } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Donate - Dialogue Student Association - UH",
  description:
    "Support DSA's mission of fostering dialogue, community service, and leadership development at the University of Houston.",
}

const givingOptions = [
  {
    title: "One-Time Gift",
    description: "Make a single donation to support our current initiatives and programs.",
    icon: DollarSign,
    amounts: ["$25", "$50", "$100", "$250"],
    cta: "Give Now",
  },
  {
    title: "Monthly Giving",
    description: "Join our sustaining donor program with recurring monthly contributions.",
    icon: CreditCard,
    amounts: ["$10/mo", "$25/mo", "$50/mo", "$100/mo"],
    cta: "Start Monthly Gift",
  },
  {
    title: "Corporate Partnership",
    description: "Partner with DSA through corporate sponsorship and matching gift programs.",
    icon: Building,
    amounts: ["$500", "$1,000", "$2,500", "Custom"],
    cta: "Partner With Us",
  },
]

export default function DonatePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main>
        {/* Hero Section (keep) */}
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
              </div>
            </div>
          </div>
        </section>

        {/* Giving Options (keep) */}
        <section id="donate-now" className="py-16 bg-dsa-light-gray lg:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-dsa-charcoal mb-4 lg:text-4xl">Ways to Give</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Choose the giving option that works best for you. Every contribution makes a difference.
              </p>
            </div>
            <div className="grid gap-8 lg:grid-cols-3">
              {givingOptions.map((option) => {
                const Icon = option.icon
                return (
                  <Card key={option.title} className="border-2 hover:border-dsa-red/20 transition-colors">
                    <CardHeader className="text-center">
                      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-dsa-red/10">
                        <Icon className="h-8 w-8 text-dsa-red" />
                      </div>
                      <CardTitle className="text-xl text-dsa-charcoal">{option.title}</CardTitle>
                      <CardDescription className="text-base leading-relaxed">{option.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-2">
                        {option.amounts.map((amount) => (
                          <Badge key={amount} variant="outline" className="justify-center py-2 text-sm">
                            {amount}
                          </Badge>
                        ))}
                      </div>
                      <Button className="w-full bg-dsa-red hover:bg-dsa-red/90">{option.cta}</Button>
                      <p className="text-xs text-muted-foreground text-center">
                        {option.title === "Corporate Partnership"
                          ? "Contact us for custom partnership opportunities"
                          : "Secure payment processing via university foundation"}
                      </p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
