"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Footer } from "@/components/footer";
import { Clock, MapPin, CalendarDays, UserRoundCheck } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import eventsData from "@/data/events.json";

type Event = {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  description: string;
  tags: string[];
  image: string;
  isPast?: boolean;
  theme?: "red" | "blue" | "green" | "amber";
};

const allEvents: Event[] = [...eventsData];

const fallbackImages = ["/dsagbm.jpg", "/DSAPIC1.jpg"];

type MonthFilter = string | "All";

export default function EventsPageClient() {
  const [monthFilter, setMonthFilter] = useState<MonthFilter>("All");

  const THEME = {
    red: {
      overlay: "from-dsa-red/15 via-dsa-red/5 to-transparent",
      rsvp: "bg-dsa-red hover:bg-dsa-red/90",
      title: "text-dsa-red",
    },
    blue: {
      overlay: "from-indigo-700/15 via-indigo-400/5 to-transparent",
      rsvp: "bg-indigo-700 hover:bg-indigo-800",
      title: "text-indigo-800",
    },
    green: {
      overlay: "from-emerald-600/15 via-emerald-400/5 to-transparent",
      rsvp: "bg-emerald-600 hover:bg-emerald-700",
      title: "text-emerald-700",
    },
    amber: {
      overlay: "from-amber-600/15 via-amber-400/5 to-transparent",
      rsvp: "bg-amber-600 hover:bg-amber-700",
      title: "text-amber-700",
    },
  } as const;

  const { upcomingEvents, pastEvents } = useMemo(() => {
    const parseDate = (e: Event) =>
      new Date(`${e.date}T${e.startTime || "00:00"}`);
    const upcoming = allEvents
      .filter((event) => !event.isPast)
      .sort((a, b) => parseDate(a).getTime() - parseDate(b).getTime());
    const past = allEvents
      .filter((event) => event.isPast)
      .sort((a, b) => parseDate(b).getTime() - parseDate(a).getTime());
    return { upcomingEvents: upcoming, pastEvents: past };
  }, []);

  // Copy some dummy events into past
  const dummyPastEvents = upcomingEvents.slice(0, 4);

  const availableMonths = useMemo<MonthFilter[]>(() => {
    const set = new Set<string>();
    upcomingEvents.forEach((e) => {
      const d = new Date(e.date);
      set.add(`${d.getFullYear()}-${d.getMonth()}`);
    });
    const formatter = new Intl.DateTimeFormat("en-US", {
      month: "short",
      year: "numeric",
    });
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
      const d = new Date(e.date);
      const label = new Intl.DateTimeFormat("en-US", {
        month: "short",
        year: "numeric",
      }).format(d);
      return label === monthFilter;
    });
  }, [upcomingEvents, monthFilter]);

  const generateICSLink = (_event: any) => "#";

  const formatTime = (timeString: string) =>
    new Date(`2000-01-01T${timeString}`).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

  const resolveImage = (img: string | undefined, idx: number) => {
    const missing =
      !img || img.trim() === "" || img.includes("placeholder.svg");
    return missing ? fallbackImages[idx % fallbackImages.length] : img;
  };

  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-white">
          <div className="relative container mx-auto px-4 pt-24 lg:pt-28 pb-10 lg:pb-12">
            <h1 className="text-4xl lg:text-6xl font-black tracking-tight text-dsa-charcoal">
              Events
            </h1>
            <p className="mt-6 text-base lg:text-lg text-neutral-700 font-medium leading-relaxed">
              Join us for dialogue nights, community service projects, and
              leadership development opportunities.
            </p>
          </div>
        </section>

        {/* UPCOMING & PAST */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="upcoming" className="w-full">
              <TabsList className="mx-auto mb-14 grid w-full max-w-md grid-cols-2 rounded-xl bg-neutral-100/70 p-1 backdrop-blur">
                <TabsTrigger
                  value="upcoming"
                  className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
                >
                  Upcoming
                </TabsTrigger>
                <TabsTrigger
                  value="past"
                  className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
                >
                  Past
                </TabsTrigger>
              </TabsList>

              {/* UPCOMING */}
              <TabsContent value="upcoming" className="space-y-16">
                {availableMonths.length > 1 && (
                  <div className="flex gap-2 flex-wrap -mt-4">
                    {availableMonths.map((m) => {
                      const active = m === monthFilter;
                      return (
                        <button
                          key={m}
                          onClick={() => setMonthFilter(m)}
                          className={`relative rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
                            active
                              ? "border-dsa-red bg-dsa-red text-white shadow-sm"
                              : "border-neutral-200 bg-white/70 hover:border-dsa-red/50 hover:text-dsa-red"
                          }`}
                        >
                          {m === "All" ? "All Months" : m}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Timeline */}
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 hidden md:block">
                    <div className="h-full w-px bg-gradient-to-b from-dsa-red via-dsa-red/30 to-transparent" />
                  </div>
                  <ol className="space-y-10 md:space-y-14">
                    {filteredUpcomingEvents.map((event, idx) => {
                      const themeKey = event.theme || "red";
                      const theme = THEME[themeKey as keyof typeof THEME];
                      const displayImage = resolveImage(event.image, idx);
                      const dateObj = new Date(event.date);
                      const monthLabel = new Intl.DateTimeFormat("en-US", {
                        month: "short",
                      }).format(dateObj);
                      const dayLabel = new Intl.DateTimeFormat("en-US", {
                        day: "2-digit",
                      }).format(dateObj);
                      return (
                        <li key={event.id} className="relative md:pl-16">
                          <div className="hidden md:block absolute left-2.5 top-4 h-3 w-3 rounded-full border-2 border-white bg-dsa-red shadow ring-4 ring-dsa-red/20" />
                          <Card className="group overflow-hidden border-neutral-200/70 bg-white transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:border-dsa-red/40">
                            <div className="flex flex-col lg:flex-row">
                              <div className="relative w-full lg:w-80 h-52 lg:h-auto shrink-0">
                                <Image
                                  src={displayImage}
                                  alt={event.title}
                                  fill
                                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div
                                  className={`absolute inset-0 bg-gradient-to-tr ${theme.overlay}`}
                                />
                                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-md bg-black/55 text-white/95 px-3 py-1.5 shadow-sm">
                                  <span className="text-xs font-semibold">
                                    {monthLabel}
                                  </span>
                                  <span className="text-lg font-extrabold leading-none">
                                    {dayLabel}
                                  </span>
                                  <span className="h-4 w-px bg-white/30" />
                                  <div className="flex items-center gap-1 text-[12px] font-medium">
                                    <Clock className="h-3.5 w-3.5" />
                                    <span>
                                      {formatTime(event.startTime)} –{" "}
                                      {formatTime(event.endTime)}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <div className="flex flex-col flex-1 p-6">
                                <CardHeader className="p-0">
                                  <CardTitle
                                    className={`text-xl font-extrabold ${theme.title}`}
                                  >
                                    {event.title}
                                  </CardTitle>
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
                                        <Badge
                                          key={tag}
                                          variant="secondary"
                                          className="text-[11px] tracking-wide"
                                        >
                                          {tag}
                                        </Badge>
                                      ))}
                                    </div>
                                  )}
                                  <div className="mt-auto pt-6 flex gap-2">
                                    <Button
                                      asChild
                                      size="sm"
                                      className={`${theme.rsvp} rounded-xl transform transition-transform duration-300 hover:scale-105`}
                                    >
                                      <Link href={generateICSLink(event)}>
                                        <UserRoundCheck className="h-4 w-4 mr-2" />
                                        RSVP
                                      </Link>
                                    </Button>
                                    <Button
                                      asChild
                                      variant="outline"
                                      size="sm"
                                      className="rounded-xl transform transition-transform duration-300 hover:scale-105"
                                    >
                                      <Link href={generateICSLink(event)}>
                                        <CalendarDays className="h-4 w-4 mr-2" />
                                        Add to Calendar
                                      </Link>
                                    </Button>
                                  </div>
                                </CardContent>
                              </div>
                            </div>
                          </Card>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </TabsContent>

              {/* PAST */}
              <TabsContent value="past" className="mt-4">
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 hidden md:block">
                    <div className="h-full w-px bg-gradient-to-b from-dsa-red via-dsa-red/30 to-transparent" />
                  </div>
                  <ol className="space-y-10 md:space-y-14">
                    {[...pastEvents, ...dummyPastEvents].map((event, idx) => {
                      const displayImage = resolveImage(event.image, idx);
                      const dateObj = new Date(event.date);
                      const monthLabel = new Intl.DateTimeFormat("en-US", {
                        month: "short",
                      }).format(dateObj);
                      const dayLabel = new Intl.DateTimeFormat("en-US", {
                        day: "2-digit",
                      }).format(dateObj);
                      return (
                        <li key={`${event.id}-past`} className="relative md:pl-16">
                          <div className="hidden md:block absolute left-2.5 top-4 h-3 w-3 rounded-full border-2 border-white bg-dsa-red shadow ring-4 ring-dsa-red/20" />
                          <Card className="group overflow-hidden border-neutral-200/70 bg-white transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:border-dsa-red/40">
                            <div className="flex flex-col lg:flex-row">
                              <div className="relative w-full lg:w-80 h-52 lg:h-auto shrink-0">
                                <Image
                                  src={displayImage}
                                  alt={event.title}
                                  fill
                                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-black/10 to-transparent" />
                                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-md bg-black/55 text-white/95 px-3 py-1.5 shadow-sm">
                                  <span className="text-xs font-semibold">
                                    {monthLabel}
                                  </span>
                                  <span className="text-lg font-extrabold leading-none">
                                    {dayLabel}
                                  </span>
                                </div>
                              </div>
                              <div className="flex flex-col flex-1 p-6">
                                <CardHeader className="p-0">
                                  <CardTitle className="text-xl font-extrabold text-dsa-charcoal">
                                    {event.title}
                                  </CardTitle>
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
                                        <Badge
                                          key={tag}
                                          variant="secondary"
                                          className="text-[11px] tracking-wide"
                                        >
                                          {tag}
                                        </Badge>
                                      ))}
                                    </div>
                                  )}
                                  {/* Notice: No RSVP or Add to Calendar buttons here */}
                                </CardContent>
                              </div>
                            </div>
                          </Card>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
