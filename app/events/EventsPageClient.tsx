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

import upcomingEventsData from "@/data/events.json";
import pastEventsData from "@/data/pastevents.json";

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
  theme?: "red" | "blue" | "green" | "amber";
  monthShort?: string;
  day?: string;
};

const fallbackImages = ["/dsagbm.jpg", "/DSAPIC1.jpg"];
type MonthFilter = string | "All";

export default function EventsPageClient() {
  // filters
  const [monthFilter, setMonthFilter] = useState<MonthFilter>("All");       // upcoming
  const [pastMonthFilter, setPastMonthFilter] = useState<MonthFilter>("All"); // past  ⬅️ NEW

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
  } as const;

  const upcomingEvents: Event[] = useMemo(() => {
    const parse = (e: Event) => new Date(`${e.date}T${e.startTime || "00:00"}`);
    return [...(upcomingEventsData as Event[])].sort(
      (a, b) => parse(a).getTime() - parse(b).getTime()
    );
  }, []);

  const pastEvents: Event[] = useMemo(() => {
    const parse = (e: Event) => new Date(`${e.date}T${e.startTime || "00:00"}`);
    return [...(pastEventsData as Event[])].sort(
      (a, b) => parse(b).getTime() - parse(a).getTime()
    );
  }, []);

  // month chips — UPCOMING (unchanged)
  const availableMonths = useMemo<MonthFilter[]>(() => {
    const set = new Set<string>();
    upcomingEvents.forEach((e) => {
      const d = new Date(e.date);
      set.add(`${d.getFullYear()}-${d.getMonth()}`);
    });
    const fmt = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" });
    return ["All", ...Array.from(set).sort().map((k) => {
      const [y, m] = k.split("-");
      return fmt.format(new Date(Number(y), Number(m), 1));
    })];
  }, [upcomingEvents]);

  const filteredUpcomingEvents = useMemo(() => {
    if (monthFilter === "All") return upcomingEvents;
    return upcomingEvents.filter((e) => {
      const label = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" })
        .format(new Date(e.date));
      return label === monthFilter;
    });
  }, [upcomingEvents, monthFilter]);

  // ⬇️ NEW: month chips — PAST
  const availablePastMonths = useMemo<MonthFilter[]>(() => {
    const set = new Set<string>();
    pastEvents.forEach((e) => {
      const d = new Date(e.date);
      set.add(`${d.getFullYear()}-${d.getMonth()}`);
    });
    const fmt = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" });
    return ["All", ...Array.from(set).sort().map((k) => {
      const [y, m] = k.split("-");
      return fmt.format(new Date(Number(y), Number(m), 1));
    })];
  }, [pastEvents]);

  const filteredPastEvents = useMemo(() => {
    if (pastMonthFilter === "All") return pastEvents;
    return pastEvents.filter((e) => {
      const label = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" })
        .format(new Date(e.date));
      return label === pastMonthFilter;
    });
  }, [pastEvents, pastMonthFilter]);

  const featuredEvent = filteredUpcomingEvents[0];

  const generateICSLink = (_: Event) => "#";
  const formatTime = (t: string) =>
    new Date(`2000-01-01T${t}`).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

  const resolveImage = (img: string | undefined, idx: number) => {
    const missing = !img || img.trim() === "" || img.includes("placeholder.svg");
    return missing ? fallbackImages[idx % fallbackImages.length] : img!;
  };

  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-white">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-40 -left-32 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle_at_center,rgba(200,16,46,0.18),transparent_65%)]" />
            <div className="absolute top-1/3 -right-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(200,16,46,0.12),transparent_70%)]" />
            <div className="absolute bottom-[-180px] left-1/4 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(200,16,46,0.14),transparent_68%)]" />
            <div className="absolute top-10 right-1/3 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(200,16,46,0.10),transparent_70%)]" />
          </div>
          <div className="relative container mx-auto px-4 pt-24 lg:pt-28 pb-10 lg:pb-12">
            <div className="grid lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-6 xl:col-span-5 max-w-2xl mb-10">
                <h1 className="text-4xl lg:text-6xl font-black tracking-tight text-dsa-charcoal">
                  Events
                </h1>
                <p className="mt-6 text-base lg:text-lg text-neutral-700 font-medium leading-relaxed">
                  Join us for dialogue nights, community service projects, and
                  leadership development opportunities.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TABS */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            {/* Past opens first */}
            <Tabs defaultValue="past" className="w-full">
              <TabsList className="mx-auto mb-14 grid w-full max-w-md grid-cols-2 rounded-xl bg-neutral-100/70 p-1 backdrop-blur">
                <TabsTrigger value="past" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Past</TabsTrigger>
                <TabsTrigger value="upcoming" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Upcoming</TabsTrigger>
              </TabsList>

              {/* PAST — with month chips + timeline */}
              <TabsContent value="past" className="space-y-16">
                {availablePastMonths.length > 1 && (
                  <div className="flex gap-2 flex-wrap -mt-4">
                    {availablePastMonths.map((m) => {
                      const active = m === pastMonthFilter;
                      return (
                        <button
                          key={m}
                          onClick={() => setPastMonthFilter(m)}
                          className={`relative rounded-full border px-4 py-1.5 text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-dsa-red/50 ${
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

                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 hidden md:block">
                    <div className="h-full w-px bg-gradient-to-b from-dsa-red via-dsa-red/30 to-transparent" />
                  </div>
                  <ol className="space-y-10 md:space-y-14">
                    {filteredPastEvents.map((event, idx) => {
                      const themeKey = event.theme || "red";
                      const theme = THEME[themeKey as keyof typeof THEME];
                      const displayImage = resolveImage(event.image, idx);
                      const d = new Date(event.date);
                      const monthLabel = new Intl.DateTimeFormat("en-US", { month: "short" }).format(d);
                      const dayLabel = new Intl.DateTimeFormat("en-US", { day: "2-digit" }).format(d);

                      return (
                        <li key={event.id} className="relative md:pl-16">
                          <div className="hidden md:block absolute left-2.5 top-4 h-3 w-3 rounded-full border-2 border-white bg-dsa-red shadow ring-4 ring-dsa-red/20" />
                          <Card className="group overflow-hidden border-neutral-200/70 transition-all hover:border-dsa-red/40 hover:shadow-md">
                            <div className="flex flex-col lg:flex-row">
                              <div className="relative w-full lg:w-80 h-52 lg:h-auto shrink-0">
                                <Image src={displayImage} alt={event.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                                <div className={`absolute inset-0 bg-gradient-to-tr ${theme.overlay}`} />
                                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-md bg-black/55 text-white/95 backdrop-blur-sm px-3 py-1.5 shadow-sm">
                                  <span className="text-xs font-semibold tracking-wide">{monthLabel}</span>
                                  <span className="text-lg font-extrabold leading-none">{dayLabel}</span>
                                  <span className="h-4 w-px bg-white/30" />
                                  <div className="flex items-center gap-1 text-[12px] font-medium">
                                    <Clock className="h-3.5 w-3.5" />
                                    <span>{formatTime(event.startTime)} – {formatTime(event.endTime)}</span>
                                  </div>
                                </div>
                              </div>

                              <div className="flex flex-col flex-1 p-6">
                                <CardHeader className="p-0">
                                  <CardTitle className={`text-xl font-extrabold ${theme.title}`}>{event.title}</CardTitle>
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

                                  <div className="mt-auto pt-6 flex flex-wrap gap-2 items-center">
                                    <Button asChild size="sm" className={`${theme.rsvp} rounded-xl`}>
                                      <Link href={generateICSLink(event)}>
                                        <UserRoundCheck className="h-4 w-4 mr-2" /> RSVP
                                      </Link>
                                    </Button>
                                    <Button asChild variant="outline" size="sm" className="rounded-xl">
                                      <Link href={generateICSLink(event)}>
                                        <CalendarDays className="h-4 w-4 mr-2" /> Add to Calendar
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
                    {filteredPastEvents.length === 0 && (
                      <li className="text-sm text-muted-foreground ml-1">No events for this month.</li>
                    )}
                  </ol>
                </div>
              </TabsContent>

              {/* UPCOMING (unchanged) */}
              <TabsContent value="upcoming" className="space-y-16">
                {availableMonths.length > 1 && (
                  <div className="flex gap-2 flex-wrap -mt-4">
                    {availableMonths.map((m) => {
                      const active = m === monthFilter;
                      return (
                        <button
                          key={m}
                          onClick={() => setMonthFilter(m)}
                          className={`relative rounded-full border px-4 py-1.5 text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-dsa-red/50 ${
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

                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 hidden md:block">
                    <div className="h-full w-px bg-gradient-to-b from-dsa-red via-dsa-red/30 to-transparent" />
                  </div>
                  <ol className="space-y-10 md:space-y-14">
                    {filteredUpcomingEvents.map((event, idx) => {
                      const themeKey = event.theme || "red";
                      const theme = THEME[themeKey as keyof typeof THEME];
                      const displayImage = resolveImage(event.image, idx);
                      const d = new Date(event.date);
                      const monthLabel = new Intl.DateTimeFormat("en-US", { month: "short" }).format(d);
                      const dayLabel = new Intl.DateTimeFormat("en-US", { day: "2-digit" }).format(d);

                      return (
                        <li key={event.id} className="relative md:pl-16">
                          <div className="hidden md:block absolute left-2.5 top-4 h-3 w-3 rounded-full border-2 border-white bg-dsa-red shadow ring-4 ring-dsa-red/20" />
                          <Card className="group overflow-hidden border-neutral-200/70 transition-all hover:border-dsa-red/40 hover:shadow-md">
                            <div className="flex flex-col lg:flex-row">
                              <div className="relative w-full lg:w-80 h-52 lg:h-auto shrink-0">
                                <Image src={displayImage} alt={event.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                                <div className={`absolute inset-0 bg-gradient-to-tr ${theme.overlay}`} />
                                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-md bg-black/55 text-white/95 backdrop-blur-sm px-3 py-1.5 shadow-sm">
                                  <span className="text-xs font-semibold tracking-wide">{monthLabel}</span>
                                  <span className="text-lg font-extrabold leading-none">{dayLabel}</span>
                                  <span className="h-4 w-px bg-white/30" />
                                  <div className="flex items-center gap-1 text-[12px] font-medium">
                                    <Clock className="h-3.5 w-3.5" />
                                    <span>{formatTime(event.startTime)} – {formatTime(event.endTime)}</span>
                                  </div>
                                </div>
                              </div>

                              <div className="flex flex-col flex-1 p-6">
                                <CardHeader className="p-0">
                                  <CardTitle className={`text-xl font-extrabold ${theme.title}`}>{event.title}</CardTitle>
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

                                  <div className="mt-auto pt-6 flex flex-wrap gap-2 items-center">
                                    <Button asChild size="sm" className={`${theme.rsvp} rounded-xl`}>
                                      <Link href={generateICSLink(event)}>
                                        <UserRoundCheck className="h-4 w-4 mr-2" /> RSVP
                                      </Link>
                                    </Button>
                                    <Button asChild variant="outline" size="sm" className="rounded-xl">
                                      <Link href={generateICSLink(event)}>
                                        <CalendarDays className="h-4 w-4 mr-2" /> Add to Calendar
                                      </Link>
                                    </Button>
                                    {event.id === (filteredUpcomingEvents[0]?.id) && (
                                      <span className="inline-flex items-center rounded-md bg-gradient-to-r from-dsa-red/15 to-red-500/15 text-dsa-red px-2 py-1 text-[10px] font-semibold tracking-wide uppercase border border-dsa-red/30">
                                        Featured
                                      </span>
                                    )}
                                  </div>
                                </CardContent>
                              </div>
                            </div>
                          </Card>
                        </li>
                      );
                    })}
                    {filteredUpcomingEvents.length === 0 && (
                      <li className="text-sm text-muted-foreground ml-1">No events in this month.</li>
                    )}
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
