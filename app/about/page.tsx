import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, HeartHandshake, Mail, MessageCircleMore, Network, Sparkles } from "lucide-react";

import { Footer } from "@/components/footer";
import { PhotoPlaceholder } from "@/components/photo-placeholder";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us - Dialogue Student Association - UH",
  description: "Learn about the Dialogue Student Association's mission, story, and values at the University of Houston.",
};

const values = [
  { icon: Sparkles, title: "Curiosity first", description: "We ask before we assume. Inquiry is where understanding begins." },
  { icon: Compass, title: "Purposeful action", description: "Dialogue matters most when it inspires action rooted in empathy." },
  { icon: HeartHandshake, title: "Radical welcome", description: "We create spaces where every student feels seen, safe, and valued." },
];

const leadershipGroups = [
  { icon: MessageCircleMore, title: "Executive leadership", description: "Guiding the organization’s mission, strategy, and campus presence." },
  { icon: HeartHandshake, title: "Community & membership", description: "Supporting members and shaping a culture of genuine belonging." },
  { icon: Network, title: "Communications & outreach", description: "Building relationships across campus and with community partners." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <section className="page-hero">
          <div className="site-container relative z-10 py-20 sm:py-28 lg:py-32">
            <div className="max-w-3xl">
              <p className="eyebrow">About DSA</p>
              <h1 className="mt-7 text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.055em] text-[#171717] sm:text-6xl lg:text-7xl">Building bridges through dialogue.</h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-[#625e59] sm:text-xl">We create spaces where curiosity wins over division and students lead with empathy, service, and intellectual courage.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button asChild className="h-12 rounded-full bg-dsa-red px-7 font-semibold hover:bg-[#a90d27]"><Link href="/contact">Join DSA <ArrowRight className="ml-1 size-4" /></Link></Button>
                <Button asChild variant="outline" className="h-12 rounded-full border-black/15 bg-white/40 px-7 font-semibold"><Link href="#mission">Our mission</Link></Button>
              </div>
            </div>
          </div>
        </section>

        <section id="mission" className="bg-white py-24 sm:py-32">
          <div className="site-container grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
            <div>
              <p className="eyebrow">Our mission</p>
              <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.045em] text-[#171717] sm:text-5xl">Difference should be the beginning of connection—not the end of it.</h2>
            </div>
            <div className="space-y-6 text-lg leading-8 text-[#5f5b57]">
              <p>We exist to build bridges across difference through meaningful dialogue, collaborative service, and transformative student leadership.</p>
              <p>At DSA, authentic connection begins with curiosity and active listening. We create intentional spaces where students from all backgrounds can engage thoughtfully, challenge their perspectives, and discover common ground.</p>
            </div>
          </div>
        </section>

        <section className="bg-[#f7f5f2] py-24 sm:py-32">
          <div className="site-container grid items-stretch gap-8 lg:grid-cols-2">
            <div className="relative min-h-[420px] overflow-hidden rounded-[2rem]">
              <PhotoPlaceholder label="DSA story photo" />
            </div>
            <div className="rounded-[2rem] bg-[#1d1c1b] p-8 text-white sm:p-12 lg:p-14">
              <p className="eyebrow text-red-300">Our story</p>
              <h2 className="mt-6 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">A home for conversations that cross boundaries.</h2>
              <div className="mt-7 space-y-5 leading-7 text-white/65">
                <p>DSA was founded at the University of Houston in October 2024 to create a shared space where students across cultures, beliefs, languages, and interests could meet one another with openness.</p>
                <p>What began as an idea has grown into a community centered on belonging, thoughtful exchange, service, and collaboration across campus.</p>
                <p>Our vision is simple: every Cougar should have a place where their story is welcomed and their perspective can help someone else see the world differently.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="leadership" className="bg-white py-24 sm:py-32">
          <div className="site-container">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <p className="eyebrow">Leadership</p>
                <h2 className="mt-5 text-4xl font-semibold tracking-[-0.045em] text-[#171717] sm:text-5xl">A new chapter is taking shape.</h2>
              </div>
              <p className="max-w-2xl text-lg leading-8 text-[#67625e]">Our leadership roster is currently being updated for the new term. Meet the functional teams that keep DSA moving forward; individual officer profiles will return once the transition is complete.</p>
            </div>

            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              {leadershipGroups.map((group) => {
                const Icon = group.icon;
                return (
                  <article key={group.title} className="rounded-3xl border border-black/[0.08] bg-[#faf9f7] p-8">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-white text-dsa-red shadow-[0_8px_25px_rgba(30,20,20,0.06)]"><Icon className="size-5" strokeWidth={1.7} /></div>
                    <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.18em] text-dsa-red">Roster update in progress</p>
                    <h3 className="mt-3 text-xl font-semibold tracking-[-0.025em] text-[#171717]">{group.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-[#706b66]">{group.description}</p>
                  </article>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col gap-5 rounded-3xl border border-dsa-red/15 bg-red-50/60 p-7 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-[#171717]">Need to reach the organization?</p>
                <p className="mt-1 text-sm text-[#6c6661]">Contact DSA directly while the leadership transition is underway.</p>
              </div>
              <Button asChild variant="outline" className="rounded-full border-dsa-red/25 bg-white text-dsa-red hover:bg-white"><Link href="mailto:uhdsaclub@gmail.com"><Mail className="mr-1 size-4" /> Email DSA</Link></Button>
            </div>
          </div>
        </section>

        <section className="bg-[#f7f5f2] py-24 sm:py-28">
          <div className="site-container">
            <div className="max-w-2xl">
              <p className="eyebrow">What grounds us</p>
              <h2 className="mt-5 text-4xl font-semibold tracking-[-0.045em] text-[#171717] sm:text-5xl">Values that make meaningful dialogue possible.</h2>
            </div>
            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <article key={value.title} className="rounded-3xl bg-white p-8 shadow-[0_12px_40px_rgba(30,20,20,0.045)]">
                    <Icon className="size-6 text-dsa-red" strokeWidth={1.7} />
                    <h3 className="mt-8 text-xl font-semibold text-[#171717]">{value.title}</h3>
                    <p className="mt-3 leading-7 text-[#6d6863]">{value.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
