import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  HeartHandshake,
  MessageCircleMore,
  Network,
  Quote,
} from "lucide-react";

import { Footer } from "@/components/footer";
import { PhotoPlaceholder } from "@/components/photo-placeholder";
import { Button } from "@/components/ui/button";

const pillars = [
  {
    icon: MessageCircleMore,
    number: "01",
    title: "Dialogue",
    description:
      "We create welcoming spaces for thoughtful conversations across different backgrounds, beliefs, and perspectives.",
  },
  {
    icon: HeartHandshake,
    number: "02",
    title: "Service",
    description:
      "We turn conversation into action through student-led service and meaningful engagement with our wider community.",
  },
  {
    icon: Network,
    number: "03",
    title: "Collaboration",
    description:
      "We work alongside campus organizations and community partners to build relationships with lasting impact.",
  },
];

const testimonials = [
  {
    quote:
      "DSA is a joy to be a part of. Hearing people’s stories, purposes, and dreams inspires me to strive to be the best version of myself.",
    author: "Sameeha O.",
    role: "Junior",
  },
  {
    quote:
      "Being part of DSA has allowed me to meet people from different backgrounds, exchange new ideas, and grow outside my comfort zone.",
    author: "Mildred J.",
    role: "Junior",
  },
  {
    quote:
      "I feel like I can authentically be myself. DSA respects everyone genuinely, regardless of who they are.",
    author: "Trinity D.",
    role: "Junior",
  },
];

const campuses = [
  { src: "/ut-austin-logo.png", alt: "UT Austin" },
  { src: "/ut-dallas-logo.png", alt: "UT Dallas" },
  { src: "/nau-logo.png", alt: "North American University" },
  { src: "/tamu-logo.png", alt: "Texas A&M University" },
  { src: "/unt.png", alt: "University of North Texas" },
  { src: "/collin2.webp", alt: "Collin College" },
  { src: "/dallascollege.png", alt: "Dallas College" },
  { src: "/smu.png", alt: "Southern Methodist University" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <section className="relative overflow-hidden border-b border-black/5 bg-[#f7f5f2]">
          <div className="absolute inset-y-0 right-0 hidden w-[46%] bg-[#efe9e5] lg:block" />
          <div className="site-container relative grid min-h-[760px] items-center gap-14 py-20 lg:grid-cols-[0.93fr_1.07fr] lg:py-24">
            <div className="relative z-10 max-w-2xl">
              <p className="eyebrow">Dialogue Student Association · UH</p>
              <h1 className="mt-7 text-balance text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-[#171717] sm:text-6xl lg:text-[5.6rem]">
                Connections begin with conversation.
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-[#5e5b57] sm:text-xl">
                A student-led community at the University of Houston bringing
                people together through dialogue, service, and collaboration.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-full bg-dsa-red px-7 font-semibold text-white shadow-none hover:bg-[#a90d27]"
                >
                  <Link href="/contact">
                    Join the community <ArrowRight className="ml-1 size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-12 rounded-full border-black/15 bg-transparent px-7 font-semibold hover:bg-white"
                >
                  <Link href="/about">Learn about DSA</Link>
                </Button>
              </div>
            </div>

            <div className="relative lg:pl-8">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_24px_70px_rgba(30,20,20,0.12)] sm:aspect-[5/4] lg:aspect-[4/5]">
                <PhotoPlaceholder label="Hero community photo" />
              </div>
              <div className="absolute -bottom-7 -left-2 hidden rounded-2xl border border-black/5 bg-white p-5 shadow-[0_18px_50px_rgba(30,20,20,0.12)] sm:block lg:-left-5">
                <div className="flex items-center gap-4">
                  <div className="flex size-11 items-center justify-center rounded-full bg-red-50 text-dsa-red">
                    <MessageCircleMore className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#171717]">Open to every student</p>
                    <p className="mt-0.5 text-xs text-[#77736f]">Every voice adds value.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-black/5 bg-white">
          <div className="site-container grid gap-8 py-10 sm:grid-cols-3 sm:divide-x sm:divide-black/10">
            <div className="sm:px-8 sm:first:pl-0">
              <p className="text-3xl font-semibold tracking-[-0.04em] text-[#171717]">150+</p>
              <p className="mt-1 text-sm text-[#706c68]">Active members</p>
            </div>
            <div className="sm:px-8">
              <p className="text-3xl font-semibold tracking-[-0.04em] text-[#171717]">8</p>
              <p className="mt-1 text-sm text-[#706c68]">Campuses in the growing network</p>
            </div>
            <div className="sm:px-8">
              <p className="text-3xl font-semibold tracking-[-0.04em] text-[#171717]">1</p>
              <p className="mt-1 text-sm text-[#706c68]">Shared mission to build understanding</p>
            </div>
          </div>
        </section>

        <section className="bg-white py-24 sm:py-32">
          <div className="site-container">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <div>
                <p className="eyebrow">Our foundation</p>
                <h2 className="mt-5 max-w-md text-4xl font-semibold leading-tight tracking-[-0.045em] text-[#171717] sm:text-5xl">
                  Three principles guide everything we do.
                </h2>
              </div>
              <p className="max-w-2xl text-lg leading-8 text-[#625f5b] lg:pt-10">
                DSA is built around a simple idea: when students have the space
                to listen with curiosity and act with purpose, stronger campus
                communities follow.
              </p>
            </div>

            <div className="mt-16 grid border-y border-black/10 lg:grid-cols-3 lg:divide-x lg:divide-black/10">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article
                    key={pillar.title}
                    className="border-b border-black/10 py-10 last:border-b-0 lg:border-b-0 lg:px-9 lg:first:pl-0 lg:last:pr-0"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="size-6 text-dsa-red" strokeWidth={1.7} />
                      <span className="text-xs font-semibold tracking-[0.16em] text-[#aaa39d]">
                        {pillar.number}
                      </span>
                    </div>
                    <h3 className="mt-10 text-2xl font-semibold tracking-[-0.03em] text-[#171717]">
                      {pillar.title}
                    </h3>
                    <p className="mt-4 leading-7 text-[#6b6763]">{pillar.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#1d1c1b] py-24 text-white sm:py-32">
          <div className="site-container grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-24">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-3xl">
                <PhotoPlaceholder label="Community feature" />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-3xl">
                <PhotoPlaceholder label="Service photo" />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-3xl">
                <PhotoPlaceholder label="Student life photo" />
              </div>
            </div>
            <div>
              <p className="eyebrow text-red-300">Student experience</p>
              <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
                Community is built in the moments between us.
              </h2>
              <p className="mt-7 text-lg leading-8 text-white/65">
                DSA gives students room to meet beyond their usual circles,
                practice genuine curiosity, and build friendships rooted in
                mutual respect.
              </p>
              <Link href="/about" className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-white/30 underline-offset-8 transition hover:decoration-white">
                Learn more about DSA <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-[#f7f5f2] py-24 sm:py-32">
          <div className="site-container">
            <div className="max-w-2xl">
              <p className="eyebrow">Student voices</p>
              <h2 className="mt-5 text-4xl font-semibold tracking-[-0.045em] text-[#171717] sm:text-5xl">
                What belonging feels like.
              </h2>
            </div>
            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <figure key={testimonial.author} className="flex min-h-80 flex-col rounded-3xl border border-black/[0.07] bg-white p-8 shadow-[0_12px_40px_rgba(30,20,20,0.05)]">
                  <Quote className="size-7 text-dsa-red" strokeWidth={1.5} />
                  <blockquote className="mt-7 flex-1 text-lg leading-8 text-[#403d39]">“{testimonial.quote}”</blockquote>
                  <figcaption className="mt-8 border-t border-black/10 pt-5">
                    <p className="font-semibold text-[#171717]">{testimonial.author}</p>
                    <p className="mt-1 text-sm text-[#807b76]">{testimonial.role}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20 sm:py-24">
          <div className="site-container">
            <div className="flex flex-col gap-5 border-b border-black/10 pb-10 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">A growing network</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-[#171717] sm:text-4xl">Dialogue beyond one campus.</h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-[#77726d]">Student communities carrying the spirit of dialogue and service across Texas and beyond.</p>
            </div>
            <div className="mt-12 grid grid-cols-2 items-center gap-x-10 gap-y-12 sm:grid-cols-4 lg:grid-cols-8">
              {campuses.map((campus) => (
                <div key={campus.src} className="flex h-16 items-center justify-center grayscale transition duration-300 hover:grayscale-0">
                  <Image src={campus.src} alt={campus.alt} width={140} height={70} className="max-h-14 w-auto object-contain" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-dsa-red py-20 text-white sm:py-24">
          <div className="site-container flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/65">Your voice belongs here</p>
              <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">Start a conversation that matters.</h2>
              <p className="mt-5 text-lg leading-8 text-white/75">Join DSA, volunteer, or partner with us to help build a more connected campus.</p>
            </div>
            <Button asChild size="lg" className="h-12 shrink-0 rounded-full bg-white px-7 font-semibold text-dsa-red hover:bg-white/90">
              <Link href="/contact">Get involved <ArrowRight className="ml-1 size-4" /></Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
