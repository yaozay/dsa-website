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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  Clock,
  MapPin,
  CalendarDays,
  UserRoundCheck,
  Star,
} from "lucide-react";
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
  monthShort?: string;
  day?: string;
  theme?: "red" | "blue" | "green" | "amber";
};

const allEvents: Event[] = [...eventsData];

const fallbackImages = ["/dsagbm.jpg", "/DSAPIC1.jpg"];

type FilterType = "all";

type MonthFilter = string | "All";

export default function EventsPageClient() {
  // Month chip filter (computed from upcoming events)
  const [monthFilter, setMonthFilter] = useState<MonthFilter>("All");

  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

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

  // Derive month chips from upcoming events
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

  const featuredEvent = filteredUpcomingEvents[0];
  const remainingUpcoming = filteredUpcomingEvents.slice(1);

  const generateICSLink = (_event: any) => "#";

  const formatTime = (timeString: string) =>
    new Date(`2000-01-01T${timeString}`).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

  const getMonthShort = (e: Event) =>
    e.monthShort ||
    new Date(e.date)
      .toLocaleDateString("en-US", { month: "short" })
      .toUpperCase();

  const getDay = (e: Event) =>
    e.day || new Date(e.date).toLocaleDateString("en-US", { day: "2-digit" });

  const resolveImage = (img: string | undefined, idx: number) => {
    const missing =
      !img || img.trim() === "" || img.includes("placeholder.svg");
    return missing ? fallbackImages[idx % fallbackImages.length] : img;
  };

  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* HERO + FEATURED EVENT (White with red gradient bursts) */}
        <section className="relative overflow-hidden bg-white">
          {/* Gradient Bursts */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-40 -left-32 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle_at_center,rgba(200,16,46,0.18),transparent_65%)]" />
            <div className="absolute top-1/3 -right-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(200,16,46,0.12),transparent_70%)]" />
            <div className="absolute bottom-[-180px] left-1/4 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(200,16,46,0.14),transparent_68%)]" />
            <div className="absolute top-10 right-1/3 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(200,16,46,0.10),transparent_70%)]" />
          </div>
          <div className="relative container mx-auto px-4 pt-24 lg:pt-28 pb-10 lg:pb-12">
            <div className="grid lg:grid-cols-12 gap-12 items-start">
              {/* Text Block */}
              <div className="lg:col-span-5 xl:col-span-4 max-w-xl">
                <h1 className="text-4xl lg:text-6xl font-black tracking-tight text-dsa-charcoal">
                  Events
                </h1>
                <p className="mt-6 text-base lg:text-lg text-neutral-700 font-medium leading-relaxed">
                  Join us for dialogue nights, community service projects, and
                  leadership development opportunities.
                </p>
              </div>

              {/* Featured Event Card */}
              {featuredEvent && (
                <div className="lg:col-span-7 xl:col-span-8">
                  <Card className="relative overflow-hidden border border-neutral-200/70 backdrop-blur-sm bg-white/95 shadow-lg shadow-dsa-red/5 hover:shadow-dsa-red/10 transition-shadow">
                    {/* Featured Ribbon */}
                    <div className="absolute -top-3 left-6 z-20">
                      <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-dsa-red via-red-500 to-dsa-red text-white text-[11px] font-semibold tracking-wide px-3 py-1 shadow-lg ring-1 ring-white/40">
                        <Star className="w-3.5 h-3.5" /> Featured Event
                      </span>
                    </div>
                    <div className="grid md:grid-cols-2">
                      <div className="relative h-75 order-2 md:order-1">
                        <Image
                          src={resolveImage(featuredEvent.image, 0)}
                          alt={featuredEvent.title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-black/10 to-transparent" />
                        <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-md bg-dsa-red text-white/95 backdrop-blur-sm px-3 py-1.5 shadow">
                          <span className="text-xs font-semibold tracking-wide">
                            {getMonthShort(featuredEvent)}{" "}
                            {getDay(featuredEvent)}
                          </span>
                          <span className="h-4 w-px bg-white/30" />
                          <div className="flex items-center gap-1 text-[12px] font-medium">
                            <Clock className="h-3.5 w-3.5" />
                            <span>
                              {formatTime(featuredEvent.startTime)} –{" "}
                              {formatTime(featuredEvent.endTime)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="relative p-5 sm:p-6 flex flex-col order-1 md:order-2">
                        <CardTitle className="mt-4 text-2xl sm:text-3xl font-extrabold leading-snug text-dsa-red">
                          {featuredEvent.title}
                        </CardTitle>
                        <div className="mt-2 inline-flex items-center gap-2">
                          <span className="inline-flex items-center rounded-md bg-dsa-red/10 text-dsa-red px-2 py-1 text-[10px] font-semibold tracking-wide uppercase">
                            Upcoming
                          </span>
                        </div>
                        <CardDescription className="mt-4 text-base font-medium leading-relaxed text-neutral-600">
                          {featuredEvent.description}
                        </CardDescription>
                        <div className="mt-4 flex items-center gap-2 text-sm font-medium text-neutral-600">
                          <MapPin className="h-4 w-4 text-dsa-red" />
                          <span>{featuredEvent.location}</span>
                        </div>
                        {!!featuredEvent.tags?.length && (
                          <div className="mt-5 flex flex-wrap gap-2">
                            {featuredEvent.tags.map((tag) => (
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
                        <div className="mt-auto pt-8 flex flex-wrap gap-3">
                          <Button
                            asChild
                            size="sm"
                            className="bg-dsa-red hover:bg-dsa-red/90 rounded-xl shadow"
                          >
                            <Link href={generateICSLink(featuredEvent)}>
                              <UserRoundCheck className="h-4 w-4 mr-2" /> RSVP
                            </Link>
                          </Button>
                          <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="rounded-xl"
                          >
                            <Link href={generateICSLink(featuredEvent)}>
                              <CalendarDays className="h-4 w-4 mr-2" /> Add to
                              Calendar
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              )}
            </div>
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
                {/* Month Chips */}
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

                {/* Timeline */}
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 hidden md:block">
                    <div className="h-full w-px bg-gradient-to-b from-dsa-red via-dsa-red/30 to-transparent" />
                  </div>
                  <ol className="space-y-10 md:space-y-14">
                    {remainingUpcoming.map((event, idx) => {
                      const themeKey = event.theme || "red";
                      const theme = THEME[themeKey as keyof typeof THEME];
                      const displayImage = resolveImage(event.image, idx + 1);
                      const dateObj = new Date(event.date);
                      const monthLabel = new Intl.DateTimeFormat("en-US", {
                        month: "short",
                      }).format(dateObj);
                      const dayLabel = new Intl.DateTimeFormat("en-US", {
                        day: "2-digit",
                      }).format(dateObj);
                      return (
                        <li key={event.id} className="relative md:pl-16">
                          {/* Dot */}
                          <div className="hidden md:block absolute left-0 top-4 h-3 w-3 rounded-full border-2 border-white bg-dsa-red shadow ring-4 ring-dsa-red/20" />
                          <Card className="group overflow-hidden border-neutral-200/70 transition-all hover:border-dsa-red/40 hover:shadow-md">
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
                                {/* Upcoming badge */}
                                <div className="absolute top-4 right-4">
                                  <span className="inline-flex items-center gap-1 rounded-full bg-white/85 backdrop-blur px-2.5 py-1 text-[11px] font-semibold text-dsa-red shadow-sm border border-dsa-red/20">
                                    <Clock className="w-3 h-3" /> Upcoming
                                  </span>
                                </div>
                                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-md bg-black/55 text-white/95 backdrop-blur-sm px-3 py-1.5 shadow-sm">
                                  <span className="text-xs font-semibold tracking-wide">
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
                                  <div className="mt-auto pt-6 flex flex-wrap gap-2">
                                    <Button
                                      asChild
                                      size="sm"
                                      className={`${theme.rsvp} rounded-xl`}
                                    >
                                      <Link href={generateICSLink(event)}>
                                        <UserRoundCheck className="h-4 w-4 mr-2" />{" "}
                                        RSVP
                                      </Link>
                                    </Button>
                                    <Button
                                      asChild
                                      variant="outline"
                                      size="sm"
                                      className="rounded-xl"
                                    >
                                      <Link href={generateICSLink(event)}>
                                        <CalendarDays className="h-4 w-4 mr-2" />{" "}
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
                    {remainingUpcoming.length === 0 && (
                      <li className="text-sm text-muted-foreground ml-1">
                        No other events in this month.
                      </li>
                    )}
                  </ol>
                </div>
              </TabsContent>

              {/* PAST */}
              <TabsContent value="past" className="mt-4">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="past-events">
                    <AccordionTrigger className="text-lg font-semibold">
                      Past Events ({pastEvents.length})
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="grid gap-6 mt-8 lg:grid-cols-2">
                        {pastEvents.map((event, idx) => {
                          const displayImage = resolveImage(event.image, idx);
                          return (
                            <Card
                              key={event.id}
                              className="h-full flex flex-col overflow-hidden rounded-2xl border border-neutral-200 transition-all duration-300 hover:border-dsa-red/30 hover:shadow-md"
                            >
                              <div className="relative h-40">
                                <Image
                                  src={displayImage}
                                  alt={event.title}
                                  fill
                                  className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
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
                                  <p className="text-sm font-medium mt-4 leading-relaxed">
                                    {event.description}
                                  </p>
                                  {!!event.tags?.length && (
                                    <div className="mt-4 flex flex-wrap gap-2">
                                      {event.tags.map((tag) => (
                                        <Badge
                                          key={tag}
                                          variant="outline"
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
                                      className="bg-dsa-red hover:bg-dsa-red/90 rounded-xl"
                                    >
                                      <Link href={generateICSLink(event)}>
                                        <UserRoundCheck className="h-4 w-4 mr-2" />{" "}
                                        RSVP
                                      </Link>
                                    </Button>
                                    <Button
                                      asChild
                                      variant="outline"
                                      size="sm"
                                      className="rounded-xl"
                                    >
                                      <Link href={generateICSLink(event)}>
                                        <CalendarDays className="h-4 w-4 mr-2" />{" "}
                                        Add to Calendar
                                      </Link>
                                    </Button>
                                  </div>
                                </CardContent>
                              </div>
                            </Card>
                          );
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
  );
}
