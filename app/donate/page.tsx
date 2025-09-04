import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Heart, Users, Calendar, BookOpen, DollarSign, CreditCard, Building, Info } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Donate - Dialogue Student Association - UH",
  description:
    "Support DSA's mission of fostering dialogue, community service, and leadership development at the University of Houston.",
}

const impactAreas = [
  {
    icon: Calendar,
    title: "Event Programming!!!",
    description: "Fund dialogue nights, workshops, and community events that bring students together.",
    examples: ["Guest speaker fees", "Event materials and supplies", "Refreshments for participants"],
  },
  {
    icon: Users,
    title: "Community Service",
    description: "Support our volunteer projects and community outreach initiatives.",
    examples: ["Transportation for service trips", "Supplies for community projects", "Partnership program costs"],
  },
  {
    icon: BookOpen,
    title: "Leadership Development",
    description: "Invest in training and resources that develop student leaders.",
    examples: ["Workshop materials", "Leadership retreat costs", "Training program resources"],
  },
  {
    icon: Heart,
    title: "Student Support",
    description: "Ensure all students can participate regardless of financial circumstances.",
    examples: ["Scholarship fund for events", "Emergency student assistance", "Accessibility accommodations"],
  },
]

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

const donationImpact = [
  { amount: "$25", impact: "Provides materials for one dialogue night session" },
  { amount: "$50", impact: "Covers transportation for community service project" },
  { amount: "$100", impact: "Funds a leadership workshop for 20 students" },
  { amount: "$250", impact: "Sponsors a guest speaker for campus event" },
  { amount: "$500", impact: "Supports a full semester of programming" },
]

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

        {/* Impact Areas */}
        <section id="impact" className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-dsa-charcoal mb-4 lg:text-4xl">Where Your Donation Goes</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Every dollar you contribute directly supports our programs and helps us create meaningful impact on
                campus and in our community.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {impactAreas.map((area) => {
                const Icon = area.icon
                return (
                  <Card key={area.title} className="border-2 hover:border-dsa-red/20 transition-colors">
                    <CardHeader className="text-center">
                      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-dsa-red/10">
                        <Icon className="h-8 w-8 text-dsa-red" />
                      </div>
                      <CardTitle className="text-lg text-dsa-charcoal">{area.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-sm leading-relaxed mb-4 text-center">
                        {area.description}
                      </CardDescription>
                      <div className="space-y-1">
                        {area.examples.map((example, index) => (
                          <div key={index} className="flex items-center text-xs text-muted-foreground">
                            <div className="w-1 h-1 bg-dsa-red rounded-full mr-2 flex-shrink-0"></div>
                            {example}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Giving Options */}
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

        {/* Donation Impact */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-dsa-charcoal mb-4 lg:text-4xl">Your Impact</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                See how your donation translates into real programs and opportunities for UH students.
              </p>
            </div>
            <div className="max-w-3xl mx-auto">
              <div className="space-y-4">
                {donationImpact.map((item, index) => (
                  <Card key={index} className="border-l-4 border-l-dsa-red">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="text-2xl font-bold text-dsa-red">{item.amount}</div>
                          <div className="text-base text-dsa-charcoal">{item.impact}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Alternative Giving */}
        <section className="py-16 bg-dsa-light-gray lg:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-dsa-charcoal mb-4 lg:text-4xl">Other Ways to Support</h2>
                <p className="text-lg text-muted-foreground">
                  Can't make a financial contribution? There are other meaningful ways to support our mission.
                </p>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-2">
                  <CardHeader>
                    <CardTitle className="text-xl text-dsa-charcoal">In-Kind Donations</CardTitle>
                    <CardDescription>Donate goods or services that support our programs and events.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                      <li>• Event supplies and materials</li>
                      <li>• Food and refreshments for events</li>
                      <li>• Professional services (design, printing, etc.)</li>
                      <li>• Technology and equipment</li>
                    </ul>
                    <Button asChild variant="outline" className="w-full bg-transparent">
                      <Link href="/contact">Discuss In-Kind Giving</Link>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-2">
                  <CardHeader>
                    <CardTitle className="text-xl text-dsa-charcoal">Corporate Matching</CardTitle>
                    <CardDescription>Many employers will match your donation, doubling your impact.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                      <li>• Check with your HR department</li>
                      <li>• Submit matching gift forms</li>
                      <li>• Include DSA's tax ID information</li>
                      <li>• Double your contribution's impact</li>
                    </ul>
                    <Button asChild variant="outline" className="w-full bg-transparent">
                      <Link href="/contact">Get Matching Info</Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Transparency */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <div className="mb-8">
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-dsa-red/10">
                  <Info className="h-10 w-10 text-dsa-red" />
                </div>
                <h2 className="text-3xl font-bold text-dsa-charcoal mb-4 lg:text-4xl">Financial Transparency</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We believe in complete transparency about how your donations are used to support our mission.
                </p>
              </div>
              <Card className="border-2 text-left">
                <CardContent className="p-8">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Program Activities</span>
                      <span className="text-dsa-red font-semibold">75%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Administrative Costs</span>
                      <span className="text-dsa-red font-semibold">15%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Fundraising</span>
                      <span className="text-dsa-red font-semibold">10%</span>
                    </div>
                  </div>
                  <div className="mt-6 pt-6 border-t">
                    <p className="text-sm text-muted-foreground">
                      As a registered student organization, DSA operates under University of Houston financial oversight
                      and maintains detailed records of all donations and expenditures.
                    </p>
                  </div>
                </CardContent>
              </Card>
              <div className="mt-8">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="lg">
                      <Info className="h-4 w-4 mr-2" />
                      Tax Information
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Tax Deductibility Information</DialogTitle>
                      <DialogDescription className="space-y-4 text-left">
                        <p>
                          The Dialogue Student Association is a registered student organization at the University of
                          Houston. Donations may be tax-deductible when processed through the UH Foundation.
                        </p>
                        <p>
                          <strong>Tax ID:</strong> XX-XXXXXXX (UH Foundation)
                        </p>
                        <p>
                          <strong>Official Name:</strong> University of Houston Foundation - Dialogue Student
                          Association Fund
                        </p>
                        <p>
                          Please consult with your tax advisor regarding the deductibility of your specific
                          contribution. You will receive a receipt for tax purposes after your donation is processed.
                        </p>
                      </DialogDescription>
                    </DialogHeader>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>
        </section>

        {/* Contact for Sponsorship */}
        <section className="py-16 bg-dsa-light-gray lg:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-dsa-charcoal mb-4 lg:text-4xl">Interested in Sponsorship?</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Partner with DSA to support student development while gaining visibility with the UH community. We offer
                various sponsorship levels and partnership opportunities.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Button asChild size="lg" className="bg-dsa-red hover:bg-dsa-red/90">
                  <Link href="/contact">Discuss Partnership</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="mailto:partnerships@dsauh.org">Email Partnerships Team</Link>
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
