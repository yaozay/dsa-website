"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AnnouncementBanner } from "@/components/announcement-banner"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { MessageCircle, Heart, Users, UserPlus, Handshake, ArrowRight, Star, Quote } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import eventsData from "@/data/events.json"
import { useState, useEffect } from "react"
import { ImageSlider } from "@/components/ImageSlider"

const pillars = [
  {
    icon: MessageCircle,
    title: "Dialogue",
    description:
      "Foster meaningful conversations across diverse perspectives and build understanding through respectful discourse.",
    gradient: "from-red-50 to-red-100"
  },
  {
    icon: Heart,
    title: "Service",
    description: "Make a positive impact in our community through volunteer work and collaborative service projects.",
    gradient: "from-red-50 to-red-100"
  },
  {
    icon: Users,
    title: "Leadership",
    description: "Develop essential leadership skills through workshops, mentorship, and hands-on experience.",
    gradient: "from-red-50 to-red-100"
  },
]

const getInvolvedOptions = [
  {
    icon: UserPlus,
    title: "Join the Club",
    description: "Become a member and participate in all our activities and events.",
    cta: "Learn More",
    href: "/contact",
  },
  {
    icon: Heart,
    title: "Volunteer",
    description: "Help with events and community service projects as your schedule allows.",
    cta: "Get Started",
    href: "/contact",
  },
  {
    icon: Handshake,
    title: "Partner/Sponsor",
    description: "Support our mission through partnerships or sponsorship opportunities.",
    cta: "Contact Us",
    href: "/contact",
  },
]

const testimonials = [
  {
    quote:
      "DSA is a joy to be a part of. I love the opportunity I get to converse with people from different backgrounds. Hearing their stories, purposes, and dreams inspire me to strive to be the best version of myself.",
    author: "Sameeha O.",
    role: "Sophmore",
    rating: 5
  },
  {
    quote: "Being part of DSA has been a great experience. It has allowed me to meet new people from different backgrounds, have meaningful conversations and exchange new ideas. It has also given me opportunity to get out of my comfort zone while learning from others and growing as a person.",
    author: "Mildred J.",
    role: "Sophmore",
    rating: 5
  },
  {
    quote: "DSA is such a wondeful organization to be a part of. I found them at their first tabling event, at the library, and I have been here ever since. I feel like I can authentically be me and I don't have to hide who I am and my pagan faith because they respect everyone equally and genuinely regardless of who you are.",
    author: "Trinity D.",
    role: "Sophomore",
    rating: 5
  },
]

const stats = [
  { number: "100+", label: "Active Members" },
  { number: "10+", label: "Events This Year" },
  { number: "2+", label: "Years at UH" },
  { number: "500+", label: "Students / Faculty Reached out to" }
]

/** Typing + animated gradient text with a caret that disappears after finish */
function TypingGradientText({
  text,
  speed = 70, // slightly slower
  className = "",
}: {
  text: string
  speed?: number
  className?: string
}) {
  const [n, setN] = useState(0)

  useEffect(() => {
    let i = 0
    const id = setInterval(() => {
      i++
      setN(i)
      if (i >= text.length) clearInterval(id)
    }, speed)
    return () => clearInterval(id)
  }, [text, speed])

  const done = n >= text.length

  const gradientClasses =
    "bg-gradient-to-r from-[#C8102E] via-[#FF0000] to-[#C8102E] bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient"

  return (
    <span className={`whitespace-pre-line ${gradientClasses} ${className}`}>
      {text.slice(0, n)}
      {/* caret shows ONLY while typing */}
      {!done && (
        <span aria-hidden="true" className={`inline-block ${gradientClasses} animate-caret select-none`}>
          |
        </span>
      )}
    </span>
  )
}

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false)
  useEffect(() => { setIsVisible(true) }, [])

  const upcomingEvents = eventsData.slice(0, 3)

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBanner />
      <Navigation />

      <main className="relative">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-dsa-light-gray via-white to-red-50">
          {/* Background Pattern behind everything */}
          <div className="absolute inset-0 opacity-5 -z-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C8102E' fill-opacity='0.1'%3E%3Cpath d='M30 30c0-16.569 13.431-30 30-30v30H30z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}
            />
          </div>

          <div className="container mx-auto px-4 py-20 lg:py-32 relative">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-24 items-center">
              {/* LEFT: text column */}
              <div
                className={`relative z-10 space-y-6 transition-all duration-1000 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                <h1 className="text-4xl lg:text-6xl font-extralight tracking-tight font-heading leading-tight text-left max-w-[20ch]">
                  <TypingGradientText
                    // Forces “with” onto the second line
                    text={"Connections begin\nwith conversations"}
                  />
                </h1>

                <p className="text-lg text-muted-foreground leading-relaxed lg:text-xl max-w-prose">
                  We're a student-led community hosting conversations, service projects, and leadership workshops open
                  to everyone.
                </p>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <Button asChild size="lg" className="bg-dsa-red hover:bg-dsa-red/90 shadow-lg hover:shadow-xl transition-all duration-300 group">
                    <Link href="/contact">
                      Join Us
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="border-2 hover:border-dsa-red hover:text-dsa-red transition-all duration-300">
                    <Link href="/events">View Events</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="border-2 hover:border-dsa-red hover:text-dsa-red transition-all duration-300">
                    <Link
                      href="https://www.gofundme.com/f/help-restore-sight-support-cataract-surgeries-in-africa/cl/s?utm_campaign=fp_sharesheet&utm_content=amp13_c&utm_medium=customer&utm_source=copy_link&lang=en_US&attribution_id=sl%3Ab4bd1beb-7571-4d0c-9276-92a638bf9421&ts=1756225240"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Donate
                    </Link>
                  </Button>
                </div>
              </div>

              {/* RIGHT: slider */}
              <div
                className={`relative z-0 transition-all duration-1000 delay-300 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                <div className="relative">
                  {/* Decorative rotated plate behind the card */}
                  <div className="absolute inset-0 bg-gradient-to-br from-dsa-red to-dsa-red/80 rounded-3xl transform rotate-6 opacity-20 -z-10"></div>

                  <div className="relative bg-white p-2 rounded-3xl shadow-2xl">
                    <ImageSlider
                      images={[
                        { url: "/dsagbm.JPG", alt: "DSA members engaging in dialogue" },
                        { url: "/DSAPIC1.JPG", alt: "DSA community service event" },
                        { url: "/DSAPIC2.JPG", alt: "Officer"},
                        { url: "/DSAPIC3.jpg", alt: "DSA members having fun"},
                        { url: "/DSAPIC5.jpg", alt: "DSA is the best!"}
                      ]}
                      className="aspect-[6/5]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="text-4xl lg:text-5xl font-bold text-dsa-red mb-2 group-hover:scale-110 transition-transform duration-300">
                    {stat.number}
                  </div>
                  <div className="text-muted-foreground font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-dsa-charcoal mb-4 lg:text-4xl">
                <span className="text-dsa-red">Our Mission</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We believe in the power of meaningful dialogue, community service, and leadership development to create
                positive change.
              </p>
            </div>
            
            <div className="grid gap-8 md:grid-cols-3">
              {pillars.map((pillar) => {
                const Icon = pillar.icon
                return (
                  <Card key={pillar.title} className="group text-center border-2 hover:border-dsa-red/20 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
                    <CardHeader>
                      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-dsa-red/10 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-8 w-8 text-dsa-red" />
                      </div>
                      <CardTitle className="text-xl text-dsa-charcoal">{pillar.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base leading-relaxed">{pillar.description}</CardDescription>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 bg-dsa-light-gray lg:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              {/* Entire heading red now */}
              <h2 className="text-3xl font-bold text-dsa-red mb-4 lg:text-4xl">
                What Our Members Say
              </h2>
              <p className="text-lg text-muted-foreground">Hear from students who have been part of our community.</p>
            </div>
            
            <div className="grid gap-8 md:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="group border-2 hover:shadow-lg transition-all duration-500 hover:-translate-y-2">
                  <CardContent className="pt-6">
                    <div className="mb-4">
                      <Quote className="h-6 w-6 text-dsa-red mb-3" />
                      <blockquote className="text-base leading-relaxed mb-4">"{testimonial.quote}"</blockquote>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-dsa-red/10 rounded-full flex items-center justify-center">
                        <span className="text-dsa-red font-semibold">
                          {testimonial.author.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <cite className="text-sm font-medium text-dsa-red not-italic">
                          {testimonial.author}, {testimonial.role}
                        </cite>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Keyframes for gradient + caret */}
      <style jsx>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradientShift 6s ease-in-out infinite;
        }
        @keyframes caretBlink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .animate-caret {
          animation: caretBlink 1s step-end infinite;
        }
      `}</style>
    </div>
  )
}
