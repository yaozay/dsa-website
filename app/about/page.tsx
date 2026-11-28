import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

import { Footer } from "@/components/footer";
import { PhotoPlaceholder } from "@/components/photo-placeholder";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us - Dialogue Student Association - UH",
  description: "Learn about the Dialogue Student Association's mission, story, and values at the University of Houston.",
};

const values = [
  { number: "01", title: "Curiosity first", description: "We ask before we assume. Inquiry is where understanding begins." },
  { number: "02", title: "Purposeful action", description: "Dialogue matters most when it inspires action rooted in empathy." },
  { number: "03", title: "Radical welcome", description: "We create spaces where every student feels seen, safe, and valued." },
];

const teams = [
  ["Executive leadership", "Mission, strategy, and campus presence"],
  ["Community & membership", "Member support and belonging"],
  ["Communications & outreach", "Campus and community relationships"],
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <section className="border-b border-black/10 bg-[#f5eee5]">
          <div className="site-container grid gap-10 py-20 sm:py-24 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:py-28">
            <p className="eyebrow lg:pt-3">About DSA</p>
            <div>
              <h1 className="font-serif text-5xl leading-[1.04] tracking-[-0.035em] text-[#28231f] sm:text-6xl lg:text-7xl">Building bridges through dialogue.</h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-[#625b55] sm:text-xl">We create spaces where curiosity wins over division and students lead with empathy, service, and intellectual courage.</p>
              <Button asChild className="mt-9 h-12 rounded-md bg-dsa-red px-6 font-semibold hover:bg-[#a20d29]"><Link href="/contact">Join DSA <ArrowRight className="ml-1 size-4" /></Link></Button>
            </div>
          </div>
        </section>

        <section className="bg-white py-20 sm:py-24">
          <div className="site-container grid gap-10 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="eyebrow">Our mission</p>
              <h2 className="mt-5 font-serif text-4xl leading-tight text-[#28231f] sm:text-5xl">Difference can be the beginning of connection.</h2>
            </div>
            <div className="space-y-5 text-lg leading-8 text-[#625c56]">
              <p>We exist to build bridges across difference through meaningful dialogue, collaborative service, and student leadership.</p>
              <p>Authentic connection begins with curiosity and active listening. We make room for students to engage thoughtfully, challenge their perspectives, and discover common ground.</p>
            </div>
          </div>
        </section>

        <section className="bg-[#2b2724] py-20 text-white sm:py-24">
          <div className="site-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
            <div className="aspect-[4/3] overflow-hidden border border-white/15"><PhotoPlaceholder label="DSA story photo" tone="dark" /></div>
            <div>
              <p className="eyebrow text-[#e7a6b0]">Our story</p>
              <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">A shared space for a diverse campus.</h2>
              <div className="mt-6 space-y-4 leading-7 text-white/65">
                <p>DSA was founded at the University of Houston in October 2024 to create a place where students across cultures, beliefs, languages, and interests could meet with openness.</p>
                <p>What began as an idea has grown into a community centered on belonging, thoughtful exchange, service, and collaboration.</p>
                <p>Our vision is simple: every Cougar should have a place where their story is welcomed and their perspective can help someone else see differently.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#fbfaf7] py-20 sm:py-24">
          <div className="site-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="eyebrow">Leadership</p>
              <h2 className="mt-5 font-serif text-4xl leading-tight text-[#28231f]">Officers</h2>
              <article className="mt-6 border-l-2 border-dsa-red bg-white px-5 py-4">
                <h3 className="text-lg font-semibold text-[#2d2925]">Abdulazim Yalcin</h3>
                <p className="mt-1 font-semibold text-dsa-red">President</p>
                <p className="mt-1 text-sm leading-6 text-[#655f59]">Junior · Industrial Engineering</p>
              </article>
            </div>
            <div className="border-y border-black/10">
              {teams.map(([title, description]) => (
                <div key={title} className="grid gap-2 border-b border-black/10 py-6 last:border-0 sm:grid-cols-[1fr_1.2fr] sm:items-center">
                  <h3 className="font-semibold text-[#2d2925]">{title}</h3>
                  <p className="text-sm text-[#736c66]">{description}</p>
                </div>
              ))}
              <div className="flex flex-col gap-4 border-t border-black/10 py-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-[#655f59]">Questions during the transition?</p>
                <Link href="mailto:uhdsaclub@gmail.com" className="inline-flex items-center gap-2 text-sm font-semibold text-dsa-red"><Mail className="size-4" /> Email DSA</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-20 sm:py-24">
          <div className="site-container">
            <div className="max-w-2xl">
              <p className="eyebrow">What grounds us</p>
              <h2 className="mt-5 font-serif text-4xl leading-tight text-[#28231f]">Values that make dialogue possible.</h2>
            </div>
            <div className="mt-12 divide-y divide-black/10 border-y border-black/10">
              {values.map((value) => (
                <article key={value.title} className="grid gap-3 py-7 sm:grid-cols-[5rem_0.7fr_1.3fr] sm:items-center">
                  <span className="text-xs font-bold tracking-[0.16em] text-dsa-red">{value.number}</span>
                  <h3 className="text-lg font-semibold text-[#2d2925]">{value.title}</h3>
                  <p className="text-sm leading-6 text-[#6e6761]">{value.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
