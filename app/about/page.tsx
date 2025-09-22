import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { MessageCircle, Heart, Users, Mail } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import teamData from "@/data/team.json"

export const metadata: Metadata = {
  title: "About Us - Dialogue Student Association - UH",
  description: "Learn about DSA's mission, history, leadership team, and what we do at the University of Houston.",
}

const whatWeDo = [
  {
    icon: MessageCircle,
    title: "Dialogue Nights",
    description:
      "Monthly facilitated discussions on important topics affecting our campus and community. We create safe spaces for respectful dialogue across different perspectives.",
  },
  {
    icon: Heart,
    title: "Community Projects",
    description:
      "Hands-on service opportunities including food bank volunteering, campus beautification, and partnerships with local nonprofits to address community needs.",
  },
  {
    icon: Users,
    title: "Campus Collaborations",
    description:
      "Working with other student organizations, academic departments, and university administration to foster inclusive dialogue and positive change on campus.",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main>
        {/* Hero Banner */}
        <section className="bg-gradient-to-r from-dsa-red to-dsa-red/80 text-white min-h-[400px] flex items-center">
          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl font-bold mb-6 lg:text-6xl">About Our Organization</h1>
              <p className="text-xl leading-relaxed lg:text-2xl">
                Fostering meaningful dialogue, community service, and leadership development at the UofH.
              </p>
            </div>
          </div>
        </section>

        {/* Leadership Team */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-dsa-charcoal mb-4 lg:text-4xl">Meet the Officers</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Meet the dedicated students leading DSA and working to build a more connected campus community.
              </p>
            </div>

            {/* Officer Cards */}
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {teamData.map((member) => (
                <Card
                  key={member.name}
                  className="
                    group relative h-full overflow-hidden
                    rounded-2xl border border-neutral-200/60 dark:border-neutral-800
                    bg-white dark:bg-neutral-900
                    transform-gpu will-change-transform
                    motion-safe:transition-transform motion-safe:duration-200
                    hover:-translate-y-1
                    shadow-sm hover:shadow-md
                  "
                >
                  {/* Decorative corner glow (static) */}
                  <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(circle_at_center,theme(colors.dsa-red/15),transparent_70%)] blur-sm" />

                  <CardHeader className="text-center">
                    {/* Avatar with subtle gradient ring */}
                    <div className="mx-auto mb-5 relative h-28 w-28">
                      <div className="absolute inset-0 rounded-full p-[2px] bg-[conic-gradient(from_180deg,theme(colors.dsa-red),#f59e0b,transparent)] opacity-30" />
                      <div className="relative h-full w-full overflow-hidden rounded-full ring-2 ring-white/70 dark:ring-neutral-800">
                        <Image
                          src={member.image || "/placeholder.svg"}
                          alt={`${member.name}, ${member.role}`}
                          fill
                          sizes="112px"
                          className="object-cover"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </div>

                    <CardTitle className="text-xl font-semibold text-dsa-charcoal dark:text-white">
                      {member.name}
                    </CardTitle>

                    {/* Role badge */}
                    <div
                      className="
                        mt-3 inline-flex items-center justify-center
                        rounded-full px-3 py-1 text-xs font-medium
                        text-dsa-red bg-dsa-red/10 ring-1 ring-dsa-red/20
                      "
                    >
                      {member.role}
                    </div>
                  </CardHeader>

                  <CardContent className="flex flex-col items-center text-center gap-5 pb-6">
                    {/* Bio */}
                    <p className="mx-auto max-w-[42ch] text-sm leading-relaxed text-muted-foreground line-clamp-4">
                      {member.bio}
                    </p>

                    {/* Contact */}
                    <div className="flex items-center justify-center">
                      <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="
                          bg-transparent
                          motion-safe:transition-[transform,opacity] motion-safe:duration-150
                          hover:scale-[1.02] focus:scale-[1.02]
                          focus-visible:ring-2 focus-visible:ring-dsa-red/40
                        "
                      >
                        <Link href={`mailto:${member.email}`} aria-label={`Email ${member.name}`}>
                          <Mail className="mr-2 h-4 w-4" />
                          Contact
                        </Link>
                      </Button>
                    </div>

                    {/* Subtle divider */}
                    <div className="h-px w-24 bg-gradient-to-r from-transparent via-neutral-300/70 to-transparent dark:via-neutral-700/70" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-dsa-charcoal mb-6 lg:text-4xl">Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed lg:text-xl">
                  The Dialogue Student Association exists to build bridges across diverse communities at the University
                  of Houston through meaningful conversation, collaborative service, and leadership development.
                </p>
              </div>

              <Card className="rounded-2xl border-2 border-dsa-red/20 bg-dsa-light-gray/50">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold text-dsa-charcoal mb-4">Our Story</h3>
                  <p className="text-base leading-relaxed mb-4">
                    Founded in 2019 by a group of passionate UH students, the Dialogue Student Association emerged from
                    a recognition that our increasingly diverse campus needed spaces for authentic conversation and
                    connection. What started as informal discussion groups in residence halls has grown into a vibrant
                    organization serving hundreds of students each year.
                  </p>
                  <p className="text-base leading-relaxed mb-4">
                    We believe that meaningful dialogue is the foundation of understanding, and that through respectful
                    conversation across differences, we can build a stronger, more inclusive campus community. Our
                    commitment to service reflects our belief that dialogue must be paired with action to create lasting
                    positive change.
                  </p>
                  <p className="text-base leading-relaxed">
                    Today, DSA continues to evolve while staying true to our core values of dialogue, service, and
                    leadership. We're proud to be a space where all Cougars can engage with important issues, develop
                    their leadership skills, and make a meaningful impact in our Houston community.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* What We Do */}
        <section className="py-16 bg-dsa-light-gray lg:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-dsa-charcoal mb-4 lg:text-4xl">What We Do</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our activities are designed to foster meaningful connections and create positive impact both on campus
                and in our broader community.
              </p>
            </div>
            <div className="grid gap-8 lg:grid-cols-3">
              {whatWeDo.map((activity) => {
                const Icon = activity.icon
                return (
                  <Card key={activity.title} className="rounded-2xl border-2 transition-colors hover:border-dsa-red/20">
                    <CardHeader className="text-center">
                      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-dsa-red/10">
                        <Icon className="h-8 w-8 text-dsa-red" />
                      </div>
                      <CardTitle className="text-xl text-dsa-charcoal">{activity.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base leading-relaxed text-center">
                        {activity.description}
                      </CardDescription>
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
