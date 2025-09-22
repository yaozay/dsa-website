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
import { Clock, MapPin, Search, CalendarDays, UserRoundCheck } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import eventsData from "@/data/events.json"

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
  isPast?: boolean
  monthShort?: string
  day?: string
  theme?: "red" | "blue" | "green" | "amber"
}

const allEvents: Event[] = [
  ...eventsData,
]

const fallbackImages = ["/dsagbm.JPG", "/DSAPIC1.JPG"]

type FilterType = "all" | "this-month" | "next-month"

export default function EventsPageClient() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filter, setFilter] = useState<FilterType>("all")

  const currentDate = new Date()
  const currentMonth = currentDate.getMonth()
  const currentYear = currentDate.getFullYear()

  const THEME = {
    red: {
      overlay: "from-dsa-red/15 via-dsa-red/5 to-transparent",
      rsvp: "bg-dsa-red hover:bg-dsa-red/90",
      title: "text-dsa-red",
      banner: "bg-dsa-red",
    },
    blue: {
      overlay: "from-indigo-700/15 via-indigo-400/5 to-transparent",
      rsvp: "bg-indigo-700 hover:bg-indigo-800",
      title: "text-indigo-800",
      banner: "bg-indigo-700",
    },
    green: {
      overlay: "from-emerald-600/15 via-emerald-400/5 to-transparent",
      rsvp: "bg-emerald-600 hover:bg-emerald-700",
      title: "text-emerald-700",
      banner: "bg-emerald-600",
    },
    amber: {
      overlay: "from-amber-600/15 via-amber-400/5 to-transparent",
      rsvp: "bg-amber-600 hover:bg-amber-700",
      title: "text-amber-700",
      banner: "bg-amber-600",
    },
  } as const

  const { upcomingEvents, pastEvents } = useMemo(() => {
    const upcoming = allEvents.filter((event) => !event.isPast)
    const past = allEvents.filter((event) => event.isPast)
    return { upcomingEvents: upcoming, pastEvents: past }
  }, [])

  const filteredUpcomingEvents = useMemo(() => {
    let filtered = upcomingEvents
    if (searchTerm) {
      const q = searchTerm.toLowerCase()
      filtered = filtered.filter(
        (event) =>
          event.title.toLowerCase().includes(q) ||
          event.description.toLowerCase().includes(q) ||
          event.tags.some((tag) => tag.toLowerCase().includes(q))
      )
    }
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

  const generateICSLink = (_event: any) => "#"

  const formatTime = (timeString: string) =>
    new Date(`2000-01-01T${timeString}`).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })

  const getMonthShort = (e: Event) =>
    e.monthShort ||
    new Date(e.date).toLocaleDateString("en-US", { month: "short" }).toUpperCase()

  const getDay = (e: Event) =>
    e.day || new Date(e.date).toLocaleDateString("en-US", { day: "2-digit" })

  const resolveImage = (img: string | undefined, idx: number) => {
    const missing = !img || img.trim() === "" || img.includes("placeholder.svg")
    return missing ? fallbackImages[idx % fallbackImages.length] : img
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main>
        <section className="bg-gradient-to-r from-dsa-red to-dsa-red/80 text-white min-h-[400px] flex items-center">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-6 lg:text-6xl">Events</h1>
            <p className="text-xl lg:text-2xl">
              Join us for dialogue nights, community service projects, and leadership development opportunities.
            </p>
          </div>
        </section>

        <section className="py-8 bg-dsa-light-gray">
          <div className="container mx-auto px-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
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
        </section>

        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="upcoming" className="w-full">
              <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-12">
                <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                <TabsTrigger value="past">Past</TabsTrigger>
              </TabsList>

              <TabsContent value="upcoming">
                <div className="grid gap-6 lg:grid-cols-2">
                  {filteredUpcomingEvents.map((event, idx) => {
                    const themeKey = event.theme || "red"
                    const theme = THEME[themeKey as keyof typeof THEME]
                    const displayImage = resolveImage(event.image, idx)

                    return (
                      <Card
                        key={event.id}
                        className="h-full flex flex-col overflow-hidden rounded-2xl border border-neutral-200 shadow-sm transition-all duration-300 transform hover:scale-[1.01] hover:border-[#C8102E]/25 hover:ring-1 hover:ring-[#C8102E]/15 hover:shadow-md"
                      >
                        <div className="relative h-56">
                          <Image src={displayImage} alt={event.title} fill className="object-cover opacity-95" />
                          <div className={`absolute inset-0 bg-gradient-to-tr pointer-events-none ${theme.overlay}`} />

                          {/* SMALL BANNER */}
                          <div className="absolute left-4 top-4">
                            <div
                              className={`inline-flex items-center gap-2 rounded-md ${theme.banner} text-white/95 backdrop-blur-sm px-3 py-1.5 shadow-sm`}
                            >
                              <span className="text-xs font-semibold tracking-wide">{getMonthShort(event)}</span>
                              <span className="text-lg font-extrabold leading-none">{getDay(event)}</span>
                              <span className="h-4 w-px bg-white/30" />
                              <div className="flex items-center gap-1 text-[12px] font-medium">
                                <Clock className="h-3.5 w-3.5" />
                                <span>
                                  {formatTime(event.startTime)} – {formatTime(event.endTime)}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col flex-1">
                          <CardHeader className="pt-6">
                            <CardTitle className={`text-xl font-extrabold ${theme.title}`}>
                              {event.title}
                            </CardTitle>
                            <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                              <MapPin className="h-4 w-4 text-dsa-red" />
                              <span>{event.location}</span>
                            </div>
                          </CardHeader>

                          <CardContent className="flex flex-col flex-1">
                            <CardDescription className="text-base font-medium mt-5">
                              {event.description}
                            </CardDescription>

                            {!!event.tags?.length && (
                              <div className="flex flex-wrap gap-2 mt-3">
                                {event.tags.map((tag) => (
                                  <Badge key={tag} variant="secondary" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            )}

                            <div className="mt-auto pt-6 flex gap-2">
                              <Button asChild size="sm" className={`${theme.rsvp} rounded-xl`}>
                                <Link href={generateICSLink(event)}>
                                  <UserRoundCheck className="h-4 w-4 mr-2" />
                                  RSVP
                                </Link>
                              </Button>
                              <Button asChild variant="outline" size="sm" className="rounded-xl">
                                <Link href={generateICSLink(event)}>
                                  <CalendarDays className="h-4 w-4 mr-2" />
                                  Add to Calendar
                                </Link>
                              </Button>
                            </div>
                          </CardContent>
                        </div>
                      </Card>
                    )
                  })}
                </div>
              </TabsContent>

              <TabsContent value="past">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="past-events">
                    <AccordionTrigger className="text-lg font-semibold">
                      Past Events ({pastEvents.length})
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="grid gap-6 mt-6 lg:grid-cols-2">
                        {pastEvents.map((event, idx) => {
                          const displayImage = resolveImage(event.image, idx)
                          return (
                            <Card
                              key={event.id}
                              className="h-full flex flex-col overflow-hidden rounded-2xl border border-neutral-200 transition-all duration-300 transform hover:scale-[1.01] hover:border-[#C8102E]/25 hover:ring-1 hover:ring-[#C8102E]/15 hover:shadow-md"
                            >
                              <div className="relative h-40">
                                <Image src={displayImage} alt={event.title} fill className="object-cover opacity-95" />
                              </div>

                              <div className="flex flex-col flex-1">
                                <CardHeader className="pt-6">
                                  <CardTitle className="text-lg font-extrabold text-dsa-charcoal">
                                    {event.title}
                                  </CardTitle>
                                  <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                                    <MapPin className="h-4 w-4 text-dsa-red" />
                                    <span>{event.location}</span>
                                  </div>
                                </CardHeader>

                                <CardContent className="flex flex-col flex-1">
                                  <p className="text-sm font-medium mt-5">{event.description}</p>

                                  {!!event.tags?.length && (
                                    <div className="mt-3 flex flex-wrap gap-2">
                                      {event.tags.map((tag) => (
                                        <Badge key={tag} variant="outline" className="text-xs">
                                          {tag}
                                        </Badge>
                                      ))}
                                    </div>
                                  )}

                                  <div className="mt-auto pt-6 flex gap-2">
                                    <Button asChild size="sm" className="bg-dsa-red hover:bg-dsa-red/90 rounded-xl">
                                      <Link href={generateICSLink(event)}>
                                        <UserRoundCheck className="h-4 w-4 mr-2" />
                                        RSVP
                                      </Link>
                                    </Button>
                                    <Button asChild variant="outline" size="sm" className="rounded-xl">
                                      <Link href={generateICSLink(event)}>
                                        <CalendarDays className="h-4 w-4 mr-2" />
                                        Add to Calendar
                                      </Link>
                                    </Button>
                                  </div>
                                </CardContent>
                              </div>
                            </Card>
                          )
                        })}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
