"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AnnouncementBanner } from "@/components/announcement-banner"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { MessageCircle, Heart, Users, Calendar, UserPlus, Handshake, ArrowRight, Star, Quote } from "lucide-react"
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
      "DSA has given me the confidence to engage in difficult conversations and truly listen to different viewpoints.",
    author: "Alex M.",
    role: "Junior",
    rating: 5
  },
  {
    quote: "The leadership workshops have been invaluable for my personal and professional development.",
    author: "Jordan K.",
    role: "Senior",
    rating: 5
  },
  {
    quote: "I made lifelong friends while making a real difference in our Houston community.",
    author: "Taylor R.",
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

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false)
  
  useEffect(() => {
    setIsVisible(true)
  }, [])

  // Get the next 3 upcoming events
  const upcomingEvents = eventsData.slice(0, 3)

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBanner />
      <Navigation />

      <main className="relative">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-dsa-light-gray via-white to-red-50">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C8102E' fill-opacity='0.1'%3E%3Cpath d='M30 30c0-16.569 13.431-30 30-30v30H30z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}></div>
          </div>
          
          <div className="container mx-auto px-4 py-20 lg:py-32 relative">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              <div className={`space-y-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                
                
              <h1 className="text-center text-4xl font-extralight tracking-tight lg:text-6xl font-heading leading-tight lg:text-left">
                Connections begin with{" "}
                <span className="inline-block whitespace-nowrap bg-gradient-to-r from-[#C8102E] via-[#FF0000] to-[#C8102E] 
                                bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient font-light leading-normal pb-1">
                  conversations
                </span>
              </h1>
                
                <p className="text-lg text-muted-foreground leading-relaxed lg:text-xl">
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
                    <Link href="https://www.gofundme.com/f/help-restore-sight-support-cataract-surgeries-in-africa/cl/s?utm_campaign=fp_sharesheet&utm_content=amp13_c&utm_medium=customer&utm_source=copy_link&lang=en_US&attribution_id=sl%3Ab4bd1beb-7571-4d0c-9276-92a638bf9421&ts=1756225240" target="_blank" rel="noopener noreferrer">
                      Donate
                    </Link>
                  </Button>
                </div>
              </div>
              
              <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-dsa-red to-dsa-red/80 rounded-3xl transform rotate-6 opacity-20"></div>
                  <div className="relative bg-white p-2 rounded-3xl shadow-2xl">
                    <ImageSlider
                      images={[
                        { url: "/dsagbm.JPG", alt: "DSA members engaging in dialogue" },
                        { url: "/dsalogo.png", alt: "DSA community service event" },
                        { url: "image_1.jpg", alt: "Officer"}
                      ]}
                      className = "aspect-[6/5]"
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
                Our <span className="text-dsa-red">Mission</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We believe in the power of meaningful dialogue, community service, and leadership development to create
                positive change.
              </p>
            </div>
            
            <div className="grid gap-8 md:grid-cols-3">
              {pillars.map((pillar, index) => {
                const Icon = pillar.icon
                return (
                  <Card key={pillar.title} className="group text-center border-2 hover:border-dsa-red/20 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
                    <CardHeader>
                      <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-dsa-red/10 group-hover:scale-110 transition-transform duration-300`}>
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

        {/* Upcoming Events */}
        <section className="py-16 bg-dsa-light-gray lg:py-24">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold text-dsa-charcoal mb-4 lg:text-4xl">
                  Upcoming <span className="text-dsa-red">Events</span>
                </h2>
                <p className="text-lg text-muted-foreground">Join us for our next activities and discussions.</p>
              </div>
              <Button asChild variant="outline" className="border-2 border-dsa-red text-dsa-red hover:bg-dsa-red hover:text-white transition-all duration-300">
                <Link href="/events">
                  View All Events
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map((event) => (
                <Card key={event.id} className="group overflow-hidden hover:shadow-lg transition-all duration-500 hover:-translate-y-2">
                  <div className="relative h-48">
                    <Image src={event.image || "/placeholder.svg"} alt={event.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="h-4 w-4 text-dsa-red" />
                      <span className="text-sm text-muted-foreground">
                        {new Date(event.date).toLocaleDateString()} • {event.startTime}
                      </span>
                    </div>
                    <CardTitle className="text-lg group-hover:text-dsa-red transition-colors duration-300">{event.title}</CardTitle>
                    <CardDescription className="text-sm text-muted-foreground">{event.location}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm mb-4 leading-relaxed">{event.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {event.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs bg-dsa-red/10 text-dsa-red border border-dsa-red/20">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <Button asChild size="sm" className="w-full bg-dsa-red hover:bg-dsa-red/90">
                      <Link href="/events">Details</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Get Involved */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-dsa-charcoal mb-4 lg:text-4xl">
                Get <span className="text-dsa-red">Involved</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                There are many ways to be part of our community and make a difference.
              </p>
            </div>
            
            <div className="grid gap-8 md:grid-cols-3">
              {getInvolvedOptions.map((option) => {
                const Icon = option.icon
                return (
                  <Card key={option.title} className="group text-center border-2 hover:border-dsa-red/20 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
                    <CardHeader>
                      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-dsa-red/10 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-8 w-8 text-dsa-red" />
                      </div>
                      <CardTitle className="text-xl text-dsa-charcoal">{option.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <CardDescription className="text-base leading-relaxed">{option.description}</CardDescription>
                      <Button asChild className="bg-dsa-red hover:bg-dsa-red/90 group/btn">
                        <Link href={option.href}>
                          {option.cta}
                          <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                      </Button>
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
              <h2 className="text-3xl font-bold text-dsa-charcoal mb-4 lg:text-4xl">
                What Our <span className="text-dsa-red">Members</span> Say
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

        {/* CTA Section */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-dsa-red to-dsa-red/90 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M30 30c0-16.569 13.431-30 30-30v30H30z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}></div>
          </div>
          
          <div className="container mx-auto px-4 text-center relative">
            <h2 className="text-4xl lg:text-5xl font-light mb-6">
              Ready to make a <span className="font-bold">difference?</span>
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto leading-relaxed">
              Join hundreds of UH students who are building bridges, serving communities, and developing leadership skills that last a lifetime.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-white text-dsa-red hover:bg-gray-100 px-8 py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-300 group"
                asChild
              >
                <Link href="/contact">
                  Join DSA Today
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-white text-white hover:bg-white hover:text-dsa-red px-8 py-4 text-lg transition-all duration-300"
                asChild
              >
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}