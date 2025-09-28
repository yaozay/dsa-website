"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AnnouncementBanner } from "@/components/announcement-banner";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  MessageCircle,
  Heart,
  Users,
  UserPlus,
  Handshake,
  ArrowRight,
  Star,
  Quote,
  Sparkles,
  Globe,
  Target,
} from "lucide-react";
import Link from "next/link";
import eventsData from "@/data/events.json";
import { useState, useEffect } from "react";
import { ImageSlider } from "@/components/ImageSlider";
import Image from "next/image";

const stats = [
  { number: "100+", label: "Active Members" },
  { number: "10+", label: "Events This Year" },
  { number: "2+", label: "Years at UH" },
  { number: "500+", label: "People Reached" }, // shortened per request
];

const pillars = [
  {
    icon: MessageCircle,
    title: "Dialogue",
    description:
      "Foster meaningful conversations across diverse perspectives and build understanding through respectful discourse.",
  },
  {
    icon: Heart,
    title: "Service",
    description:
      "Make a positive impact in our community through volunteer work and collaborative service projects.",
  },
  {
    icon: Users,
    title: "Leadership",
    description:
      "Develop essential leadership skills through workshops, mentorship, and hands-on experience.",
  },
];

const getInvolvedOptions = [
  {
    icon: UserPlus,
    title: "Join the Club",
    description:
      "Become a member and participate in all our activities and events.",
    cta: "Learn More",
    href: "/contact",
  },
  {
    icon: Heart,
    title: "Volunteer",
    description:
      "Help with events and community service projects as your schedule allows.",
    cta: "Get Started",
    href: "/contact",
  },
  {
    icon: Handshake,
    title: "Partner/Sponsor",
    description:
      "Support our mission through partnerships or sponsorship opportunities.",
    cta: "Contact Us",
    href: "/contact",
  },
];

const testimonials = [
  {
    quote:
      "DSA is a joy to be a part of. I love the opportunity I get to converse with people from different backgrounds. Hearing their stories, purposes, and dreams inspire me to strive to be the best version of myself.",
    author: "Sameeha O.",
    role: "Sophomore",
    rating: 5,
  },
  {
    quote:
      "Being part of DSA has been a great experience. It has allowed me to meet new people from different backgrounds, have meaningful conversations and exchange new ideas. It has also given me opportunity to get out of my comfort zone while learning from others and growing as a person.",
    author: "Mildred J.",
    role: "Sophomore",
    rating: 5,
  },
  {
    quote:
      "DSA is such a wonderful organization to be a part of. I found them at their first tabling event, at the library, and I have been here ever since. I feel like I can authentically be me and I don't have to hide who I am because they respect everyone equally and genuinely regardless of who you are.",
    author: "Trinity D.",
    role: "Sophomore",
    rating: 5,
  },
];

/** Typing + animated gradient text with a caret that disappears after finish */
function TypingGradientText({
  text,
  speed = 70, // slightly slower
  className = "",
}: {
  text: string;
  speed?: number;
  className?: string;
}) {
  const [n, setN] = useState(0);

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i++;
      setN(i);
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);

  const done = n >= text.length;

  const gradientClasses =
    "bg-gradient-to-r from-[#C8102E] via-[#FF0000] to-[#C8102E] bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient";

  return (
    <span className={`whitespace-pre-line ${gradientClasses} ${className}`}>
      {text.slice(0, n)}
      {/* caret shows ONLY while typing */}
      {!done && (
        <span
          aria-hidden="true"
          className={`inline-block ${gradientClasses} animate-caret select-none`}
        >
          |
        </span>
      )}
    </span>
  );
}

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const upcomingEvents = eventsData.slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBanner />
      <Navigation />

      <main className="relative">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-red-50/30">
          {/* Enhanced Background Elements */}
          <div className="absolute inset-0 -z-10">
            {/* Gradient Orbs */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-dsa-red/20 to-red-300/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-blue-200/20 to-purple-200/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

            {/* Geometric Pattern */}
            <div className="absolute inset-0 opacity-[0.02]">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C8102E' fill-opacity='0.4'%3E%3Cpath d='M30 30c0-16.569 13.431-30 30-30v30H30z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}
              />
            </div>
          </div>

          {/* Floating Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-dsa-red/30 rounded-full animate-bounce delay-0"></div>
            <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-blue-400/30 rounded-full animate-bounce delay-500"></div>
            <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-purple-400/30 rounded-full animate-bounce delay-1000"></div>
          </div>

          <div className="container mx-auto px-4 py-16 lg:py-20 relative">
            <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 items-center">
              {/* LEFT: text column */}
              <div
                className={`relative z-10 space-y-6 transition-all duration-1000 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
              >
                <h1 className="text-5xl lg:text-7xl font-light tracking-tight leading-[1.1] text-left">
                  <TypingGradientText
                    // Forces “with” onto the second line
                    text={"Connections begin\nwith conversations"}
                  />
                </h1>

                <p className="text-lg text-muted-foreground leading-relaxed lg:text-xl max-w-prose">
                  We're a student-led community hosting conversations, service
                  projects, and leadership workshops open to everyone.
                </p>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <Button
                    asChild
                    size="lg"
                    className="bg-dsa-red hover:bg-dsa-red/90 shadow-lg hover:shadow-xl transition-all duration-300 group"
                  >
                    <Link href="/contact">
                      Join Us
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="border-2 hover:border-dsa-red hover:text-dsa-red transition-all duration-300"
                  >
                    <Link href="/events">View Events</Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="border-2 hover:border-dsa-red hover:text-dsa-red transition-all duration-300"
                  >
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
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
              >
                <div className="relative">
                  {/* Decorative rotated plate behind the card */}
                  <div className="absolute inset-0 bg-gradient-to-br from-dsa-red to-dsa-red/80 rounded-3xl transform rotate-6 opacity-20 -z-10"></div>

                  <div className="relative bg-white p-2 rounded-3xl shadow-2xl">
                    <ImageSlider
                      images={[
                        {
                          url: "/dsagbm.JPG",
                          alt: "DSA members engaging in dialogue",
                        },
                        {
                          url: "/DSAPIC1.JPG",
                          alt: "DSA community service event",
                        },
                        { url: "/DSAPIC2.JPG", alt: "Officer" },
                        { url: "/DSAPIC3.jpg", alt: "DSA members having fun" },
                        { url: "/DSAPIC5.jpg", alt: "DSA is the best!" },
                      ]}
                      className="aspect-[6/5]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Enhanced Stats Section */}
        <section className="py-24 bg-gradient-to-b from-white via-slate-50 to-white relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10"></div>

          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dsa-red/10 border border-dsa-red/20 text-dsa-red text-sm font-medium mb-6">
                <Target className="w-4 h-4" />
                <span>Our Impact</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
                Our Impact in{" "}
                <span className="bg-gradient-to-r from-dsa-red via-red-500 to-dsa-red bg-clip-text text-transparent">
                  Numbers
                </span>
              </h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                Building connections that matter
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="group">
                  <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 bg-white/80 backdrop-blur-sm">
                    <CardContent className="p-6 lg:p-8">
                      <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-dsa-red to-red-400 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        {index === 0 && (
                          <Users className="w-8 h-8 text-white" />
                        )}
                        {index === 1 && (
                          <Target className="w-8 h-8 text-white" />
                        )}
                        {index === 2 && (
                          <Globe className="w-8 h-8 text-white" />
                        )}
                        {index === 3 && (
                          <Heart className="w-8 h-8 text-white" />
                        )}
                      </div>
                      <div className="text-3xl lg:text-4xl font-bold text-dsa-red mb-2 group-hover:scale-105 transition-transform duration-300">
                        {stat.number}
                      </div>
                      <div className="text-slate-600 font-medium text-sm lg:text-base">
                        {stat.label}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Enhanced Mission Section */}
        <section className="py-20 lg:py-28 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50/50 to-white -z-10"></div>

          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dsa-red/10 border border-dsa-red/20 text-dsa-red text-sm font-medium mb-6">
                <Target className="w-4 h-4" />
                <span>Our Foundation</span>
              </div>

              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Built on Three{" "}
                <span className="bg-gradient-to-r from-dsa-red via-red-500 to-dsa-red bg-clip-text text-transparent">
                  Core Pillars
                </span>
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                We believe in the power of meaningful dialogue, community
                service, and leadership development to create lasting positive
                change in our world.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3 lg:gap-12">
              {pillars.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <Card
                    key={pillar.title}
                    className="group text-center border-0 shadow-lg hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 bg-white/80 backdrop-blur-sm overflow-hidden relative"
                  >
                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-dsa-red/0 via-dsa-red/0 to-dsa-red/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    <CardHeader className="pb-4 relative z-10">
                      <div className="mx-auto mb-6 relative">
                        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-dsa-red to-red-400 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                          <Icon className="h-10 w-10 text-white" />
                        </div>
                        {/* Floating ring */}
                        <div className="absolute inset-0 rounded-3xl border-2 border-dsa-red/20 scale-125 opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-700"></div>
                      </div>
                      <CardTitle className="text-2xl text-slate-800 mb-3 group-hover:text-dsa-red transition-colors duration-300">
                        {pillar.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="relative z-10">
                      <CardDescription className="text-base leading-relaxed text-slate-600 group-hover:text-slate-700 transition-colors duration-300">
                        {pillar.description}
                      </CardDescription>

                      {/* Hover indicator */}
                      <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-12 h-0.5 bg-gradient-to-r from-dsa-red to-red-400 mx-auto rounded-full"></div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Partner Universities Section */}
        <section className="py-16 lg:py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50/40 to-white -z-10" />
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 lg:mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dsa-red/10 border border-dsa-red/20 text-dsa-red text-sm font-medium mb-6">
                <Target className="w-4 h-4" />
                <span>Growing Presence</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                DSA at Other{" "}
                <span className="bg-gradient-to-r from-dsa-red via-red-500 to-dsa-red bg-clip-text text-transparent">
                  Universities
                </span>
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto text-base lg:text-lg leading-relaxed">
                Expanding dialogue and service beyond our home campus.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 md:gap-12 items-center">
              {[
                { src: "/ut-austin-logo.png", alt: "UT Austin" },
                { src: "/ut-dallas-logo.png", alt: "UT Dallas" },
                { src: "/nau-logo.png", alt: "Northern Arizona University" },
              ].map((logo) => (
                <div
                  key={logo.src}
                  className="relative group flex items-center justify-center"
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={250}
                    height={150}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Enhanced Testimonials */}
        <section className="py-20 lg:py-28 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
          {/* Background Elements */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-dsa-red/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium mb-6 backdrop-blur-sm">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span>Student Voices</span>
              </div>

              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Stories from Our{" "}
                <span className="bg-gradient-to-r from-dsa-red via-red-400 to-orange-400 bg-clip-text text-transparent">
                  Community
                </span>
              </h2>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                Hear from students who have found their voice and purpose
                through DSA.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3 lg:gap-10">
              {testimonials.map((testimonial, index) => (
                <Card
                  key={index}
                  className="group border-0 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-all duration-700 hover:-translate-y-3 hover:shadow-2xl hover:shadow-dsa-red/10 overflow-hidden relative"
                >
                  {/* Gradient border effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-dsa-red/50 via-transparent to-blue-500/50 p-[1px] rounded-lg">
                    <div className="w-full h-full bg-slate-800/90 rounded-lg"></div>
                  </div>

                  <CardContent className="p-8 relative z-10">
                    <div className="mb-6">
                      {/* Enhanced quote icon */}
                      <div className="w-12 h-12 bg-gradient-to-r from-dsa-red to-red-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                        <Quote className="h-6 w-6 text-white" />
                      </div>
                      <blockquote className="text-base leading-relaxed text-slate-200 mb-6 font-light italic">
                        "{testimonial.quote}"
                      </blockquote>
                    </div>

                    <div className="flex items-center gap-2 mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 fill-yellow-400 text-yellow-400 group-hover:scale-110 transition-transform duration-300"
                          style={{ transitionDelay: `${i * 100}ms` }}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gradient-to-r from-dsa-red to-red-400 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                        <span className="text-white font-bold text-lg">
                          {testimonial.author.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <cite className="text-white font-semibold not-italic block">
                          {testimonial.author}
                        </cite>
                        <span className="text-slate-400 text-sm">
                          {testimonial.role}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Get Involved / CTA Section */}
        <section className="py-24 lg:py-32 relative overflow-hidden bg-white">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-[-10%] left-[5%] w-[40rem] h-[40rem] bg-gradient-to-br from-dsa-red/20 via-red-400/10 to-transparent rounded-full blur-3xl"></div>
            <div className="absolute bottom-[-15%] right-[0%] w-[46rem] h-[46rem] bg-gradient-to-tr from-red-500/20 via-dsa-red/10 to-transparent rounded-full blur-3xl"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(200,16,46,0.10),transparent_60%)]" />
          </div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <div className="max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dsa-red/10 border border-dsa-red/20 text-dsa-red text-sm font-medium mb-8 backdrop-blur-sm">
                <Sparkles className="w-4 h-4" />
                <span>Join Our Movement</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight tracking-tight">
                Ready to Make a <br className="hidden lg:block" />
                <span className="bg-gradient-to-r from-dsa-red via-red-500 to-dsa-red bg-clip-text text-transparent">
                  Difference?
                </span>
              </h2>
              <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
                Whether you want to join our community, volunteer for causes you
                care about, or support our mission through partnerships, there's
                a place for you here.
              </p>
              <div className="grid gap-6 md:grid-cols-3 mb-12">
                {getInvolvedOptions.map((option) => {
                  const Icon = option.icon;
                  return (
                    <Card
                      key={option.title}
                      className="bg-white/70 text-slate-800 border border-white/60 backdrop-blur-sm hover:bg-white/90 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl group"
                    >
                      <CardContent className="p-8 text-center">
                        <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-dsa-red/15 to-red-500/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <Icon className="w-8 h-8 text-dsa-red" />
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-slate-800 group-hover:text-dsa-red transition-colors">
                          {option.title}
                        </h3>
                        <p className="text-slate-600 text-sm leading-relaxed mb-6">
                          {option.description}
                        </p>
                        <Button
                          asChild
                          variant="outline"
                          className="border-dsa-red/30 text-dsa-red hover:bg-dsa-red hover:text-white font-semibold"
                        >
                          <Link href={option.href}>{option.cta}</Link>
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-dsa-red hover:bg-dsa-red/90 text-white text-lg px-8 py-6 rounded-2xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
                >
                  <Link href="/contact">
                    <span className="flex items-center gap-3">
                      Join DSA Today <ArrowRight className="w-5 h-5" />
                    </span>
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-2 border-dsa-red/30 text-dsa-red hover:bg-dsa-red hover:text-white text-lg px-8 py-6 rounded-2xl backdrop-blur-sm transition-colors"
                >
                  <Link
                    href="https://www.gofundme.com/f/help-restore-sight-support-cataract-surgeries-in-africa/cl/s?utm_campaign=fp_sharesheet&utm_content=amp13_c&utm_medium=customer&utm_source=copy_link&lang=en_US&attribution_id=sl%3Ab4bd1beb-7571-4d0c-9276-92a638bf9421&ts=1756225240"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="flex items-center gap-2">
                      <Heart className="w-4 h-4" /> Support Our Cause
                    </span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <style jsx>{`
        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        .animate-gradient {
          animation: gradientShift 8s ease-in-out infinite;
        }
        @keyframes caretBlink {
          0%,
          49% {
            opacity: 1;
          }
          50%,
          100% {
            opacity: 0;
          }
        }
        .animate-caret {
          animation: caretBlink 1.2s step-end infinite;
        }
      `}</style>
    </div>
  );
}
