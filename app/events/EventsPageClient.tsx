"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Footer } from "@/components/footer";
import { MapPin, CalendarDays, UserRoundCheck } from "lucide-react";
import eventsData from "@/data/events.json";
import pastEventsData from "@/data/past_events.json";
import { ImageSlider } from "@/components/ImageSlider";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";

type Event = {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  startTime: string;
  endTime: string;
  location: string;
  description: string;
  tags: string[];
  image?: string;
  images?: string[];
  rsvpUrl?: string;
};

const UPCOMING_EVENTS: Event[] = [...(eventsData as Event[])];
const PAST_EVENTS: Event[] = [...(pastEventsData as Event[])];
const fallbackImages = ["/dsagbm.jpg", "/DSAPIC1.jpg"];

type MonthFilter = string | "All";

export default function EventsPageClient() {
  const [monthFilter, setMonthFilter] = useState<MonthFilter>("All");
  const [selectedTab, setSelectedTab] = useState("upcoming");

  const parseLocalDate = (date: string) => new Date(`${date}T00:00:00`);
  const parseLocalDateTime = (date: string, time?: string) => new Date(`${date}T${time || "00:00"}`);

  // Sort events
  const { upcomingEvents, pastEvents } = useMemo(() => {
    const upcoming = UPCOMING_EVENTS.slice().sort(
      (a, b) => parseLocalDateTime(a.date, a.startTime).getTime() - parseLocalDateTime(b.date, b.startTime).getTime()
    );
    const past = PAST_EVENTS.slice().sort(
      (a, b) => parseLocalDateTime(b.date, b.startTime).getTime() - parseLocalDateTime(a.date, a.startTime).getTime()
    );
    return { upcomingEvents: upcoming, pastEvents: past };
  }, []);

  const availableMonths = useMemo<MonthFilter[]>(() => {
    const set = new Set<string>();
    upcomingEvents.forEach((e) => {
      const d = parseLocalDate(e.date);
      set.add(`${d.getFullYear()}-${d.getMonth()}`);
    });
    const formatter = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" });
    return [
      "All",
      ...Array.from(set)
        .sort((a, b) => (a > b ? 1 : -1))
        .map((key) => {
          const [y, m] = key.split("-");
          return formatter.format(new Date(Number(y), Number(m), 1));
        }),
    ];
  }, [upcomingEvents]);

  const filteredUpcomingEvents = useMemo(() => {
    if (monthFilter === "All") return upcomingEvents;
    return upcomingEvents.filter((e) => {
      const d = parseLocalDate(e.date);
      const label = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" }).format(d);
      return label === monthFilter;
    });
  }, [upcomingEvents, monthFilter]);

  const formatTime = (timeString: string) =>
    new Date(`2000-01-01T${timeString}`).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

  const resolveImage = (img: string | undefined, idx: number) => {
    const missing = !img || img.trim() === "" || img.includes("placeholder.svg");
    return missing ? fallbackImages[idx % fallbackImages.length] : img;
  };

  const buildSlides = (event: Event, idx: number) => {
    const srcs = event.images && event.images.length > 0 ? event.images : [resolveImage(event.image, idx)];
    const dateObj = parseLocalDate(event.date);
    const monthLabel = new Intl.DateTimeFormat("en-US", { month: "short" }).format(dateObj);
    const dayLabel = new Intl.DateTimeFormat("en-US", { day: "2-digit" }).format(dateObj);

    const chip = {
      dateLabel: `${monthLabel} ${dayLabel}`,
      timeLabel: `${formatTime(event.startTime)} – ${formatTime(event.endTime)}`,
    };

    return srcs.map((url, i) => ({
      url,
      alt: `${event.title} – ${i + 1}`,
      chip,
    }));
  };

  const handleRSVP = (event: Event) => {
    if (!event.rsvpUrl) return;
    window.open(event.rsvpUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-white before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_25%_20%,rgba(220,38,38,0.18),transparent_70%)] before:z-0">
          <div className="relative z-10 container mx-auto px-4 pt-24 lg:pt-32 pb-20">
            <div className="max-w-5xl">
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-left">
                <span className="bg-gradient-to-r from-dsa-red via-red-500 to-dsa-red bg-clip-text text-transparent">
                  "Creating Moments That
                </span>{" "}
                <span className="text-black">Inspire Connection"</span>
              </h1>
              <p className="mt-6 text-base lg:text-lg text-neutral-700 font-medium leading-relaxed max-w-2xl">
                We host events where curiosity meets community. From dialogue nights to service projects, uniting
                students through empathy, learning, and shared purpose.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  onClick={() => {
                    setSelectedTab("upcoming");
                    document.getElementById("upcoming")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="rounded-xl bg-dsa-red hover:bg-dsa-red/90"
                >
                  View Upcoming Events
                </Button>
                <Button
                  onClick={() => {
                    setSelectedTab("past");
                    document.getElementById("past")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  variant="outline"
                  className="rounded-xl"
                >
                  Past Highlights
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* EVENTS SECTION */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
              <TabsList className="mx-auto mb-14 grid w-full max-w-md grid-cols-2 rounded-xl bg-neutral-100/70 p-1 backdrop-blur">
                <TabsTrigger value="upcoming" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                  Upcoming
                </TabsTrigger>
                <TabsTrigger value="past" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                  Past
                </TabsTrigger>
              </TabsList>

              {/* UPCOMING EVENTS */}
              <TabsContent value="upcoming" className="space-y-16" id="upcoming">
                <ol className="space-y-14">
                  {filteredUpcomingEvents.map((event, idx) => (
                    <li key={event.id}>
                      <Card className="overflow-hidden border-neutral-200/70 hover:border-dsa-red/40 hover:shadow-md transition-all">
                        <div className="flex flex-col lg:flex-row lg:items-stretch">
                          {/* IMAGE (smaller like before, cropped) */}
                         {/* IMAGE (better fit, less cropping) */}
                         <div className="lg:w-5/12 w-full flex-shrink-0 flex items-center justify-center p-4">
                            <div className="relative w-full overflow-hidden rounded-xl shadow-sm bg-neutral-50">
                              <ImageSlider
                                images={buildSlides(event, idx)}
                                className="w-full h-auto object-contain rounded-xl"
                                aspect="aspect-[4/3]"
                                intervalMs={3500}
                              />
                            </div>
                          </div>

                          {/* TEXT */}
                          <div className="flex flex-col justify-between p-6 lg:w-7/12">
                            <CardHeader className="p-0">
                              <CardTitle className="text-xl font-extrabold text-black">{event.title}</CardTitle>
                              <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                                <MapPin className="h-4 w-4 text-dsa-red" />
                                <span>{event.location}</span>
                              </div>
                            </CardHeader>

                            <CardContent className="p-0 mt-5 flex flex-col flex-1">
                              <CardDescription className="text-base font-medium leading-relaxed">
                                {event.description}
                              </CardDescription>

                              {!!event.tags?.length && (
                                <div className="flex flex-wrap gap-2 mt-4">
                                  {event.tags.map((tag) => (
                                    <Badge key={tag} variant="secondary" className="text-[11px] tracking-wide">
                                      {tag}
                                    </Badge>
                                  ))}
                                </div>
                              )}

                              {/* BUTTONS + POPOVER */}
                              <div className="mt-auto pt-6 flex flex-wrap gap-2 items-center">
                                <Popover>
                                  <PopoverTrigger asChild>
                                    <Button size="sm" className="bg-dsa-red hover:bg-dsa-red/90 rounded-xl text-white">
                                      <UserRoundCheck className="h-4 w-4 mr-2" /> Details
                                    </Button>
                                  </PopoverTrigger>

                                  <PopoverContent
                                    side="top"
                                    align="start"
                                    className="w-72 bg-white border shadow-lg rounded-xl p-4 text-sm space-y-3"
                                  >
                                    <p className="font-semibold text-black">{event.title}</p>

                                    <div className="flex items-start gap-2 text-muted-foreground">
                                      <MapPin className="h-4 w-4 mt-0.5 text-dsa-red" />
                                      <div className="flex flex-col">
                                        <span>{event.location}</span>
                                        <a
                                          href={
                                            event.location.toLowerCase().includes("tba")
                                              ? "https://maps.google.com"
                                              : event.location.toLowerCase().includes("pgh")
                                              ? "https://www.google.com/maps/search/?api=1&query=Philip+Guthrie+Hoffman+Hall+University+of+Houston"
                                              : event.location.toLowerCase().includes("rec")
                                              ? "https://www.google.com/maps/place/University+of+Houston+-+Campus+Recreation+and+Wellness+Center/@29.7192851,-95.3423243,17z"
                                              : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                                  event.location
                                                )}`
                                          }
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="text-dsa-red font-medium hover:underline mt-1"
                                        >
                                          View on Google Maps
                                        </a>
                                      </div>
                                    </div>

                                    <div className="flex items-start gap-2 text-muted-foreground">
                                      <CalendarDays className="h-4 w-4 mt-0.5 text-dsa-red" />
                                      <div className="flex flex-col">
                                        <span className="font-medium">
                                          {parseLocalDate(event.date).toLocaleDateString("en-US", {
                                            weekday: "long",
                                            month: "long",
                                            day: "numeric",
                                          })}
                                        </span>
                                        <span>
                                          {formatTime(event.startTime)} – {formatTime(event.endTime)}
                                        </span>
                                      </div>
                                    </div>

                                    {event.rsvpUrl && (
                                      <a
                                        href={event.rsvpUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-dsa-red font-medium hover:underline"
                                      >
                                        <UserRoundCheck className="h-4 w-4" />
                                        RSVP Link
                                      </a>
                                    )}
                                  </PopoverContent>
                                </Popover>

                                <Button
                                  onClick={() => handleRSVP(event)}
                                  variant="outline"
                                  size="sm"
                                  className="rounded-xl"
                                  disabled={!event.rsvpUrl}
                                >
                                  <UserRoundCheck className="h-4 w-4 mr-2" />
                                  {event.rsvpUrl ? "RSVP" : "RSVP (TBA)"}
                                </Button>
                              </div>
                            </CardContent>
                          </div>
                        </div>
                      </Card>
                    </li>
                  ))}
                </ol>
              </TabsContent>

              {/* PAST EVENTS */}
              <TabsContent value="past" className="space-y-16" id="past">
                <ol className="space-y-14">
                  {pastEvents.map((event, idx) => (
                    <li key={event.id}>
                      <Card className="overflow-hidden border-neutral-200/70 hover:border-neutral-400/60 hover:shadow-md transition-all">
                        <div className="flex flex-col lg:flex-row lg:items-stretch">
                          {/* IMAGE (same sizing/crop) */}
                          <div className="lg:w-5/12 w-full flex-shrink-0 flex items-center justify-center p-4">
                            <div className="relative w-full max-w-[560px] overflow-hidden rounded-xl shadow-sm bg-neutral-50">
                              <ImageSlider
                                images={buildSlides(event, idx)}
                                className="w-full h-auto object-cover rounded-xl"
                                aspect="aspect-[16/10] lg:aspect-[16/9]"
                                intervalMs={3500}
                              />
                            </div>
                          </div>

                          <div className="flex flex-col justify-between p-6 lg:w-7/12">
                            <CardHeader className="p-0">
                              <CardTitle className="text-xl font-extrabold text-black">{event.title}</CardTitle>
                              <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                                <MapPin className="h-4 w-4 text-dsa-red" />
                                <span>{event.location}</span>
                              </div>
                            </CardHeader>

                            <CardContent className="p-0 mt-5 flex flex-col flex-1">
                              <CardDescription className="text-base font-medium leading-relaxed">
                                {event.description}
                              </CardDescription>

                              {!!event.tags?.length && (
                                <div className="flex flex-wrap gap-2 mt-4">
                                  {event.tags.map((tag) => (
                                    <Badge key={tag} variant="outline" className="text-[11px] tracking-wide">
                                      {tag}
                                    </Badge>
                                  ))}
                                </div>
                              )}

                              {/* PAST EVENTS: Only Details button */}
                              <div className="mt-auto pt-6 flex flex-wrap gap-2 items-center">
                                <Popover>
                                  <PopoverTrigger asChild>
                                    <Button size="sm" className="bg-neutral-700 hover:bg-neutral-800 rounded-xl">
                                      <UserRoundCheck className="h-4 w-4 mr-2" /> Details
                                    </Button>
                                  </PopoverTrigger>

                                  <PopoverContent
                                    side="top"
                                    align="start"
                                    className="w-72 bg-white border shadow-lg rounded-xl p-4 text-sm space-y-3"
                                  >
                                    <p className="font-semibold text-black">{event.title}</p>

                                    <div className="flex items-start gap-2 text-muted-foreground">
                                      <MapPin className="h-4 w-4 mt-0.5 text-dsa-red" />
                                      <div className="flex flex-col">
                                        <span>{event.location}</span>
                                        <a
                                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                            event.location
                                          )}`}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="text-dsa-red font-medium hover:underline mt-1"
                                        >
                                          View on Google Maps
                                        </a>
                                      </div>
                                    </div>

                                    <div className="flex items-start gap-2 text-muted-foreground">
                                      <CalendarDays className="h-4 w-4 mt-0.5 text-dsa-red" />
                                      <div className="flex flex-col">
                                        <span className="font-medium">
                                          {parseLocalDate(event.date).toLocaleDateString("en-US", {
                                            weekday: "long",
                                            month: "long",
                                            day: "numeric",
                                          })}
                                        </span>
                                        <span>
                                          {formatTime(event.startTime)} – {formatTime(event.endTime)}
                                        </span>
                                      </div>
                                    </div>

                                    {event.rsvpUrl && (
                                      <a
                                        href={event.rsvpUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-dsa-red font-medium hover:underline"
                                      >
                                        <UserRoundCheck className="h-4 w-4" />
                                        RSVP Link
                                      </a>
                                    )}
                                  </PopoverContent>
                                </Popover>
                              </div>
                            </CardContent>
                          </div>
                        </div>
                      </Card>
                    </li>
                  ))}
                </ol>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
