import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Footer } from "@/components/footer";
import {
  Mail,
  ArrowRight,
  Sparkles,
  Target,
  Handshake,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import teamData from "@/data/team.json";
import internsData from "@/data/interns.json";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImageSlider } from "@/components/ImageSlider";

export const metadata: Metadata = {
  title: "About Us - Dialogue Student Association - UH",
  description:
    "Learn about DSA's mission, history, and leadership team at the University of Houston.",
};

function WhyItMattersBox() {
  return (
    <div className="rounded-2xl border border-neutral-200/70 bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="relative px-6 py-6 md:px-8 md:py-8">
        {/* Decorative accent */}
        <div className="absolute left-0 top-6 bottom-6 w-1 bg-gradient-to-b from-dsa-red to-rose-400 rounded-r-full" />
        
        <div className="pl-6">
          <h3 className="mb-4 text-xl md:text-2xl font-semibold tracking-tight text-black">
            Why It Matters
          </h3>

          <div className="space-y-4 text-base leading-7 text-neutral-700">
            <p>
              Polarization and social fragmentation can shrink our sense of
              community. We create intentional spaces where students discover
              shared humanity and practice civic empathy.
            </p>
            <p className="mb-0">
              Our approach blends reflection, skill-building, and collaborative
              action—equipping students to listen deeply, speak thoughtfully, and
              lead responsibly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const coreValues = [
  {
    icon: Sparkles,
    title: "Curiosity First",
    desc: "We ask before we assume. Inquiry is the starting place for connection and understanding.",
  },
  {
    icon: Target,
    title: "Purposeful Action",
    desc: "Dialogue matters most when it inspires action rooted in empathy and shared responsibility.",
  },
  {
    icon: Handshake,
    title: "Radical Welcome",
    desc: "We intentionally create spaces where every student feels seen, safe, and valued.",
  },
];

export default function AboutPage() {
  const getMemberImage = (img?: string) => {
    if (!img) return "/placeholder-user.jpg";
    return img.startsWith("/") ? img : `/${img}`;
  };

  const SectionDivider = () => (
    <div className="w-full" aria-hidden="true">
      <div className="container mx-auto px-4">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-neutral-300/70 to-transparent dark:via-neutral-700/60" />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-white before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_25%_20%,rgba(220,38,38,0.18),transparent_70%)] before:z-0">
          <div className="relative z-10 container mx-auto px-4 pt-24 lg:pt-32 pb-20">
            <div className="max-w-5xl">
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-left">
                <span className="bg-gradient-to-r from-dsa-red via-red-500 to-dsa-red bg-clip-text text-transparent">
                  "Building Bridges
                </span>
                <br />
                Through Dialogue"
              </h1>
              <p className="mt-6 text-base lg:text-lg text-neutral-700 font-medium leading-relaxed max-w-2xl">
                We create spaces where curiosity wins over division and
                students lead with empathy, service, and intellectual courage.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  asChild
                  className="rounded-xl bg-dsa-red hover:bg-dsa-red/90"
                >
                  <Link href="#team">
                    Meet the Team <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="rounded-xl">
                  <Link href="#mission">Our Mission</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* MISSION + STORY */}
        <section id="mission" className="py-20 lg:py-28 relative">
          <div className="relative container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-14 items-stretch">
              {/* LEFT COLUMN */}
              <div className="flex flex-col lg:w-5/12 h-full">
                <div>
                  <h2 className="text-4xl lg:text-5xl font-bold text-black tracking-tight mb-4">
                    Our Mission
                  </h2>
                  <p className="text-lg leading-relaxed text-neutral-700">
                    We exist to build bridges across difference through
                    meaningful dialogue, collaborative service, and
                    transformative student leadership formation.
                  </p>
                </div>

                <div className="mt-8 flex-1 rounded-2xl overflow-hidden shadow-md flex flex-col justify-end">
                  {/* Ensure the paths are relative to the /public directory */}
                  <ImageSlider
                    images={[
                      { url: "/dsaguyspic.jpg", alt: "Guys Pic" },
                      { url: "/interngrouppic.jpg", alt: "Intern Pic" },
                      { url: "/dsagrouppic.jpg", alt: "Group Pic" },
                    ]}
                    aspect="aspect-[6/5]"
                    intervalMs={3500}
                  />
                </div>


              {/* RIGHT COLUMN */}
              <div className="flex-1 flex items-center">
                <Card className="rounded-2xl border border-neutral-200/70 bg-dsa-light-gray/40 flex flex-col justify-center h-full w-full">
                  <CardContent className="px-10 py-8 space-y-5 text-neutral-700 leading-relaxed">
                    <h3 className="text-4xl font-semibold text-black mb-10">Our Story</h3>

                    <p>
                      At the University of Houston, recognized as the most diverse
                      university in Houston, we noticed something missing. While there
                      were many specialized clubs for different cultures, religions, and
                      interests, there wasn’t a single space that truly brought everyone
                      together. That’s why in October 2024, we founded the Dialogue
                      Student Association (DSA) to create a home where students from all
                      races, languages, religions, backgrounds, and cultures could
                      connect, share their perspectives, and build bridges of
                      understanding.
                    </p>

                    <p>
                      Since our founding, we’ve grown from zero members to over 130 in
                      less than a year. We believe this rapid growth reflects a deep need
                      for dialogue — spaces where students feel safe to vocalize their
                      ideas, learn from one another, and form meaningful connections.
                      Through general body meetings, tabling events, social services, and
                      collaborations with other organizations, DSA not only strengthens
                      our community but also introduces students to the wide variety of
                      clubs across UH and different perspectives.
                    </p>

                    <p className="mb-0">
                      Looking ahead, we see DSA as more than just a student
                      organization—it’s a movement to make sure every Cougar feels they
                      belong. Our vision is to create lasting circles of dialogue and
                      friendship where everyone is welcome, celebrated, and inspired to
                      give back. At DSA, we’re not just building a club, we’re building a
                      community!
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* LEADERSHIP TEAM */}
        <section
          id="team"
          className="py-20 lg:py-28 bg-gradient-to-b from-white via-dsa-light-gray/40 to-white"
        >
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-black tracking-tight mb-4">
                Leadership Team
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Students shaping a culture of mindful dialogue and authentic
                service.
              </p>
            </div>

            {/* Tabs for Officers / Interns */}
            <Tabs defaultValue="officers" className="w-full">
              <TabsList className="mx-auto mb-12 grid w-full max-w-md grid-cols-2 rounded-xl bg-neutral-100/70 p-1 backdrop-blur">
                <TabsTrigger
                  value="officers"
                  className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
                >
                  Officers
                </TabsTrigger>
                <TabsTrigger
                  value="interns"
                  className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
                >
                  Interns
                </TabsTrigger>
              </TabsList>

              {/* OFFICERS */}
              <TabsContent value="officers" className="mt-0">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
                  {teamData.map((member) => {
                    const img = getMemberImage(member.image);
                    return (
                      <Card
                        key={member.name}
                        className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-200/70 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 shadow-sm hover:shadow-md transition-shadow text-center"
                      >
                        <div className="relative h-56 w-full overflow-hidden">
                          <Image
                            src={img}
                            alt={member.name}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width:768px) 100vw, 300px"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
                        </div>

                        <CardHeader className="px-5 pt-5 pb-0">
                          <CardTitle className="text-lg font-bold text-black group-hover:text-dsa-red transition-colors">
                            {member.name}
                          </CardTitle>
                        </CardHeader>

                        <CardContent className="px-5 pt-2 pb-5 flex flex-col items-center text-center gap-3">
                          <div className="inline-flex items-center justify-center max-w-full">
                            <span className="inline-flex items-center rounded-full bg-dsa-red/10 text-dsa-red text-[11px] font-semibold tracking-wide px-3 py-1 ring-1 ring-dsa-red/20">
                              {member.role}
                            </span>
                          </div>

                          <p className="text-sm leading-relaxed text-neutral-600 min-h-[48px]">
                            {member.bio}
                          </p>

                          <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="rounded-lg hover:border-dsa-red/40 hover:text-dsa-red transition-colors"
                          >
                            <Link
                              href={`mailto:${member.email}`}
                              aria-label={`Email ${member.name}`}
                            >
                              <Mail className="h-4 w-4 mr-2" /> Contact
                            </Link>
                          </Button>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </TabsContent>

              {/* INTERNS */}
              <TabsContent value="interns" className="mt-0">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
                  {(internsData as any[]).map((member, idx) => {
                    const img = getMemberImage(member.image);
                    return (
                      <Card
                        key={`${member.name}-${idx}`}
                        className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-200/70 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 shadow-sm hover:shadow-md transition-shadow text-center"
                      >
                        <div className="relative h-56 w-full overflow-hidden">
                          <Image
                            src={img}
                            alt={member.name}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width:768px) 100vw, 300px"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
                        </div>

                        <CardHeader className="px-5 pt-5 pb-0">
                          <CardTitle className="text-lg font-bold text-black group-hover:text-dsa-red transition-colors">
                            {member.name}
                          </CardTitle>
                        </CardHeader>

                        <CardContent className="px-5 pt-2 pb-5 flex flex-col items-center text-center gap-3">
                          <div className="inline-flex items-center justify-center max-w-full">
                            <span className="inline-flex items-center rounded-full bg-dsa-red/10 text-dsa-red text-[11px] font-semibold tracking-wide px-3 py-1 ring-1 ring-dsa-red/20">
                              {member.role}
                            </span>
                          </div>

                          <p className="text-sm leading-relaxed text-neutral-600 min-h-[48px]">
                            {member.bio}
                          </p>

                          <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="rounded-lg hover:border-dsa-red/40 hover:text-dsa-red transition-colors"
                          >
                            <Link
                              href={`mailto:${member.email}`}
                              aria-label={`Email ${member.name}`}
                            >
                              <Mail className="h-4 w-4 mr-2" /> Contact
                            </Link>
                          </Button>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        <SectionDivider />

        {/* CORE VALUES */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl lg:text-5xl font-bold text-black tracking-tight mb-4">
                What Grounds Us
              </h2>
              <p className="mt-3 text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
                A culture shaped by values that make meaningful dialogue
                possible.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {coreValues.map((v) => {
                const Icon = v.icon;
                return (
                  <Card
                    key={v.title}
                    className="relative overflow-hidden rounded-2xl border border-neutral-200/70 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85 hover:border-dsa-red/30 transition-colors"
                  >
                    <CardHeader className="relative pb-3">
                      <div className="h-12 w-12 rounded-lg bg-dsa-red/10 flex items-center justify-center">
                        <Icon className="h-6 w-6 text-dsa-red" />
                      </div>
                      <CardTitle className="mt-3 text-lg font-semibold text-black">
                        {v.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0 pb-5">
                      <p className="text-sm leading-relaxed text-neutral-600">
                        {v.desc}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <SectionDivider />
      </main>
      <Footer />
    </div>
  );
}
