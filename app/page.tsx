import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HandHeart, MessagesSquare, UsersRound } from "lucide-react";

import { Footer } from "@/components/footer";
import { PhotoPlaceholder } from "@/components/photo-placeholder";
import { Button } from "@/components/ui/button";

const focusAreas = [
  {
    icon: MessagesSquare,
    title: "Meaningful dialogue",
    description: "Conversations that help students listen well, ask better questions, and learn across difference.",
  },
  {
    icon: HandHeart,
    title: "Community service",
    description: "Student-led opportunities to turn empathy into practical support for the wider Houston community.",
  },
  {
    icon: UsersRound,
    title: "Campus connection",
    description: "Partnerships that bring organizations and students together around shared purpose.",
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
        <section className="border-b border-black/10 bg-[#f5eee5]">
          <div className="site-container grid gap-12 py-20 sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-20 lg:py-28">
            <div className="max-w-3xl">
              <p className="eyebrow">University of Houston</p>
              <h1 className="mt-6 font-serif text-5xl leading-[1.04] tracking-[-0.035em] text-[#28231f] sm:text-6xl lg:text-7xl">
                A welcoming place for thoughtful and beautiful conversation.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-[#625b55] sm:text-xl">
                Dialogue Student Association brings students together across
                backgrounds through conversation, service, and shared campus life.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-12 rounded-md bg-dsa-red px-6 font-semibold text-white hover:bg-[#a20d29]">
                  <Link href="/contact">Join DSA <ArrowRight className="ml-1 size-4" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 rounded-md border-[#bdb2a8] bg-transparent px-6 font-semibold text-[#342f2a] hover:bg-white/60">
                  <Link href="/about">Learn about our mission</Link>
                </Button>
              </div>
            </div>

            <aside className="border-l-2 border-dsa-red bg-white/55 p-7 sm:p-9" aria-label="DSA at a glance">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-dsa-red">At a glance</p>
              <h2 className="mt-4 font-serif text-3xl leading-tight text-[#2b2622]">Built for students who want to connect with purpose.</h2>
              <dl className="mt-8 divide-y divide-black/10 border-y border-black/10">
                <div className="grid grid-cols-[4rem_1fr] gap-4 py-4">
                  <dt className="font-serif text-2xl text-dsa-red">150+</dt>
                  <dd className="self-center text-sm text-[#655f59]">Active members</dd>
                </div>
                <div className="grid grid-cols-[4rem_1fr] gap-4 py-4">
                  <dt className="font-serif text-2xl text-dsa-red">8</dt>
                  <dd className="self-center text-sm text-[#655f59]">Campuses in the growing network</dd>
                </div>
                <div className="grid grid-cols-[4rem_1fr] gap-4 py-4">
                  <dt className="font-serif text-2xl text-dsa-red">All</dt>
                  <dd className="self-center text-sm text-[#655f59]">UH students are welcome</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section className="bg-white py-20 sm:py-24">
          <div className="site-container">
            <div className="max-w-2xl">
              <p className="eyebrow">What we do</p>
              <h2 className="mt-5 font-serif text-4xl leading-tight tracking-[-0.025em] text-[#28231f] sm:text-5xl">
                We make room for people to know one another better.
              </h2>
            </div>
            <div className="mt-14 grid border-y border-black/10 md:grid-cols-3 md:divide-x md:divide-black/10">
              {focusAreas.map((area) => {
                const Icon = area.icon;
                return (
                  <article key={area.title} className="border-b border-black/10 py-9 last:border-0 md:border-0 md:px-9 md:first:pl-0 md:last:pr-0">
                    <Icon className="size-6 text-dsa-red" strokeWidth={1.6} />
                    <h3 className="mt-7 text-lg font-semibold text-[#2b2723]">{area.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[#6e6761]">{area.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#2b2724] py-20 text-white sm:py-24">
          <div className="site-container grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-20">
            <div>
              <p className="eyebrow text-[#e7a6b0]">The student experience</p>
              <h2 className="mt-5 max-w-xl font-serif text-4xl leading-tight tracking-[-0.025em] sm:text-5xl">
                Belonging grows through small, genuine moments.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/65">
                DSA gives students a consistent place to meet beyond their usual
                circles, contribute their perspective, and form friendships rooted
                in curiosity and respect.
              </p>
              <Link href="/about" className="mt-8 inline-flex items-center gap-2 border-b border-white/40 pb-1 text-sm font-semibold text-white transition hover:border-white">
                Read our story <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="aspect-[4/3] overflow-hidden border border-white/15">
              <PhotoPlaceholder label="Community photo" tone="dark" />
            </div>
          </div>
        </section>

        <section className="bg-[#fbfaf7] py-20 sm:py-24">
          <div className="site-container">
            <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
              <div>
                <p className="eyebrow">Student voices</p>
                <h2 className="mt-5 font-serif text-4xl leading-tight text-[#28231f]">Why students stay.</h2>
              </div>
              <div className="divide-y divide-black/10 border-y border-black/10">
                <blockquote className="py-8">
                  <p className="font-serif text-2xl leading-9 text-[#3b3530]">“Hearing people’s stories, purposes, and dreams inspires me to strive to be the best version of myself.”</p>
                  <footer className="mt-4 text-sm font-semibold text-[#6c655f]">Sameeha O. · Junior</footer>
                </blockquote>
                <blockquote className="py-8">
                  <p className="font-serif text-2xl leading-9 text-[#3b3530]">“DSA has allowed me to meet people from different backgrounds, exchange new ideas, and grow outside my comfort zone.”</p>
                  <footer className="mt-4 text-sm font-semibold text-[#6c655f]">Mildred J. · Junior</footer>
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-black/10 bg-white py-16 sm:py-20">
          <div className="site-container">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">A growing network</p>
                <h2 className="mt-4 font-serif text-3xl text-[#28231f] sm:text-4xl">Dialogue beyond one campus.</h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-[#716a64]">Student communities carrying the same commitment to dialogue and service.</p>
            </div>
            <div className="mt-10 grid grid-cols-2 items-center gap-x-10 gap-y-10 sm:grid-cols-4 lg:grid-cols-8">
              {campuses.map((campus) => (
                <div key={campus.src} className="flex h-14 items-center justify-center grayscale opacity-65 transition hover:opacity-100">
                  <Image src={campus.src} alt={campus.alt} width={130} height={60} className="max-h-12 w-auto object-contain" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f5eee5] py-16 sm:py-20">
          <div className="site-container flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-dsa-red">Ready to get involved?</p>
              <h2 className="mt-3 font-serif text-4xl leading-tight text-[#28231f]">There is a place for your voice here.</h2>
            </div>
            <Button asChild size="lg" className="h-12 shrink-0 rounded-md bg-dsa-red px-6 font-semibold hover:bg-[#a20d29]">
              <Link href="/contact">Contact & join <ArrowRight className="ml-1 size-4" /></Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
