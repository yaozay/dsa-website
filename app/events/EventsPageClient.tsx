"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Calendar, Clock, MapPin, Search, CalendarDays, UserRoundCheck } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import eventsData from "@/data/events.json"

// Define a type for the event
type Event = {
  id: string
  title: string
  date: string
  startTime: string
  endTime: string
  location: string
  description: string
  tags: string[]
  image: string
  isPast?: boolean // Optional property for events without isPast
}

// Extended events data with past events for demonstration
const allEvents: Event[] = [
  ...eventsData,
  // Past events
  {
    id: "5",
    title: "DSA Intern/Info Session",
    date: "2025-08-24",
    startTime: "0:00",
    endTime: "12:00",
    location: "SCS Astrodome",
    description: "Info Session for prospective DSA interns.",
    tags: [],
    image: "/placeholder.svg?height=200&width=400",
    isPast: true,
  },
  {
    id: "4",
    title: "General Body Meeting",
    date: "2025-09-20",
    startTime: "16:00",
    endTime: "18:00",
    location: "Student Center North, Room 220",
    description: "Interactive workshop focused on building effective teams and collaborative leadership skills.",
    tags: ["leadership", "workshop", "teamwork"],
    image: "/placeholder.svg?height=200&width=400",
    isPast: true,
  },
  {
    id: "5",
    title: "Community Service: Park Cleanup",
    date: "2024-01-13",
    startTime: "08:00",
    endTime: "12:00",
    location: "Hermann Park",
    description: "Helped clean and beautify Hermann Park while connecting with our Houston community.",
    tags: ["service", "community", "environment"],
    image: "/placeholder.svg?height=200&width=400",
    isPast: true,
  },
]

type FilterType = "all" | "this-month" | "next-month"

export default function EventsPageClient() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filter, setFilter] = useState<FilterType>("all")

  const currentDate = new Date()
  const currentMonth = currentDate.getMonth()
  const currentYear = currentDate.getFullYear()

  const { upcomingEvents, pastEvents } = useMemo(() => {
    const upcoming = allEvents.filter((event) => !event.isPast)
    const past = allEvents.filter((event) => event.isPast)
    return { upcomingEvents: upcoming, pastEvents: past }
  }, [])

  const filteredUpcomingEvents = useMemo(() => {
    let filtered = upcomingEvents

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (event) =>
          event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          event.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase())),
      )
    }

    // Apply date filter
    if (filter !== "all") {
      filtered = filtered.filter((event) => {
        const eventDate = new Date(event.date)
        const eventMonth = eventDate.getMonth()
        const eventYear = eventDate.getFullYear()

        if (filter === "this-month") {
          return eventMonth === currentMonth && eventYear === currentYear
        } else if (filter === "next-month") {
          const nextMonth = currentMonth === 11 ? 0 : currentMonth + 1
          const nextYear = currentMonth === 11 ? currentYear + 1 : currentYear
          return eventMonth === nextMonth && eventYear === nextYear
        }
        return true
      })
    }

    return filtered
  }, [upcomingEvents, searchTerm, filter, currentMonth, currentYear])

  const generateICSLink = (event: any) => {
    // TODO: Implement actual ICS file generation
    return "#"
  }

  const generateMapsLink = (location: string) => {
    return `https://maps.google.com/?q=${encodeURIComponent(location)}`
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const formatTime = (timeString: string) => {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-dsa-red to-dsa-red/80 text-white py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl font-bold mb-6 lg:text-6xl">Events</h1>
              <p className="text-xl leading-relaxed lg:text-2xl">
                Join us for dialogue nights, community service projects, and leadership development opportunities.
              </p>
            </div>
          </div>
        </section>

        {/* Filters and Search */}
        <section className="py-8 bg-dsa-light-gray">
          <div className="container mx-auto px-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search events..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-full sm:w-64"
                  />
                </div>
                <Select value={filter} onValueChange={(value: FilterType) => setFilter(value)}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Filter by date" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Events</SelectItem>
                    <SelectItem value="this-month">This Month</SelectItem>
                    <SelectItem value="next-month">Next Month</SelectItem>
                  </SelectContent>
                </Select>
              </div>
             
            </div>
          </div>
        </section>

        {/* Events Tabs */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="upcoming" className="w-full">
              <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-12">
                <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
                <TabsTrigger value="past">Past Events</TabsTrigger>
              </TabsList>

              {/* Upcoming Events */}
              <TabsContent value="upcoming" className="space-y-8">
                {filteredUpcomingEvents.length === 0 ? (
                  <div className="text-center py-12">
                    <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-dsa-charcoal mb-2">No events found</h3>
                    <p className="text-muted-foreground">
                      {searchTerm || filter !== "all"
                        ? "Try adjusting your search or filter criteria."
                        : "Check back soon for upcoming events!"}
                    </p>
                  </div>
                ) : (
                  <div className="grid gap-6 lg:grid-cols-2">
                    {filteredUpcomingEvents.map((event) => (
                      <Card
                        key={event.id}
                        className="overflow-hidden border-2 hover:border-dsa-red/20 transition-colors"
                      >
                        <div className="relative h-48">
                          <Image
                            src={event.image || "/placeholder.svg"}
                            alt={event.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <CardHeader>
                          <div className="flex items-center gap-2 mb-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4 text-dsa-red" />
                            <span>{formatDate(event.date)}</span>
                          </div>
                          <div className="flex items-center gap-2 mb-2 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4 text-dsa-red" />
                            <span>
                              {formatTime(event.startTime)} - {formatTime(event.endTime)}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4 text-dsa-red" />
                            <span>{event.location}</span>
                          </div>
                          <CardTitle className="text-xl text-dsa-charcoal">{event.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <CardDescription className="text-base leading-relaxed">{event.description}</CardDescription>
                          <div className="flex flex-wrap gap-2">
                            {event.tags.map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex flex-col gap-2 sm:flex-row">
                            <Button asChild size="sm" className="bg-dsa-red hover:bg-dsa-red/90">
                              <Link href={generateICSLink(event)}>
                                <UserRoundCheck className="h-4 w-4 mr-2" />
                                RSVP
                              </Link>
                            </Button>
                            <Button asChild variant="outline" size="sm">
                              <Link href={generateMapsLink(event.location)} target="_blank" rel="noopener noreferrer">
                              <CalendarDays className="h-4 w-4 mr-2" />
                                Add to Calendar
                              </Link>
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>

              {/* Past Events */}
              <TabsContent value="past">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="past-events">
                    <AccordionTrigger className="text-lg font-semibold">
                      Past Events ({pastEvents.length})
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="grid gap-6 mt-6 lg:grid-cols-2">
                        {pastEvents.map((event) => (
                          <Card key={event.id} className="overflow-hidden opacity-75">
                            <div className="relative h-32">
                              <Image
                                src={event.image || "/placeholder.svg"}
                                alt={event.title}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <CardHeader className="pb-4">
                              <div className="flex items-center gap-2 mb-2 text-sm text-muted-foreground">
                                <Calendar className="h-4 w-4" />
                                <span>{formatDate(event.date)}</span>
                              </div>
                              <CardTitle className="text-lg">{event.title}</CardTitle>
                              <CardDescription className="text-sm">{event.location}</CardDescription>
                            </CardHeader>
                            <CardContent>
                              <p className="text-sm mb-3 leading-relaxed">{event.description}</p>
                              <div className="flex flex-wrap gap-2">
                                {event.tags.map((tag) => (
                                  <Badge key={tag} variant="outline" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-dsa-light-gray lg:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-dsa-charcoal mb-4 lg:text-4xl">Stay Connected</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Don't miss out on our upcoming events. Join our community to stay informed about all DSA activities.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Button asChild size="lg" className="bg-dsa-red hover:bg-dsa-red/90">
                  <Link href="/contact">Join DSA</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/contact">Get Event Updates</Link>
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
