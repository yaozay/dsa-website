import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  MessageCircle,
  Heart,
  Users,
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

export const metadata: Metadata = {
  title: "About Us - Dialogue Student Association - UH",
  description:
    "Learn about DSA's mission, history, leadership team, and what we do at the University of Houston.",
};

const whatWeDo = [
  {
    icon: MessageCircle,
    title: "Dialogue Nights",
    description:
      "Facilitated, student-led conversations about identity, belief, justice, and community—designed for listening and perspective-taking.",
  },
  {
    icon: Heart,
    title: "Community Projects",
    description:
      "Service initiatives and partnerships that translate conversation into collective action and tangible impact in Houston.",
  },
  {
    icon: Users,
    title: "Campus Collaborations",
    description:
      "Strategic partnerships with orgs, departments, and centers to co-create inclusive programming and amplify student voices.",
  },
];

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
      <Navigation />
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-white">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-40 -left-32 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle_at_center,rgba(200,16,46,0.18),transparent_65%)]" />
            <div className="absolute top-1/3 -right-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(200,16,46,0.12),transparent_70%)]" />
            <div className="absolute bottom-[-180px] left-1/4 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(200,16,46,0.14),transparent_68%)]" />
            <div className="absolute top-10 right-1/3 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(200,16,46,0.10),transparent_70%)]" />
          </div>
          <div className="relative container mx-auto px-4 pt-24 lg:pt-32 pb-20">
            <div className="max-w-3xl">
              <h1 className="text-4xl lg:text-6xl font-black tracking-tight text-dsa-charcoal">
                Building Bridges Through Dialogue
              </h1>
              <p className="mt-6 text-base lg:text-lg text-neutral-700 font-medium leading-relaxed max-w-2xl">
                We cultivate campuses where curiosity triumphs over division and
                students lead with empathy, service, and intellectual courage.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  asChild
                  className="rounded-xl bg-dsa-red hover:bg-dsa-red/90"
                >
                  <Link href="#officers">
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

        {/* OFFICERS */}
        <section
          id="officers"
          className="py-20 lg:py-28 bg-gradient-to-b from-white via-dsa-light-gray/40 to-white"
        >
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-dsa-charcoal tracking-tight mb-4">
                Leadership Team
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Students shaping a culture of mindful dialogue and authentic
                service.
              </p>
            </div>
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {teamData.map((member, idx) => {
                const img = getMemberImage(member.image);
                return (
                  <Card
                    key={member.name}
                    className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-200/70 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 shadow-sm hover:shadow-md transition-shadow"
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
                      <CardTitle className="text-lg font-bold text-dsa-charcoal group-hover:text-dsa-red transition-colors">
                        {member.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="px-5 pt-2 pb-5 flex flex-col gap-3">
                      <div className="inline-flex items-center max-w-full">
                        <span className="inline-flex items-center rounded-full bg-dsa-red/10 text-dsa-red text-[11px] font-semibold tracking-wide px-3 py-1 ring-1 ring-dsa-red/20">
                          {member.role}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-neutral-600 min-h-[48px]">
                        {member.bio}
                      </p>
                      <div className="flex justify-between items-center">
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
                        <div className="text-[11px] font-medium text-neutral-400">
                          #{String(idx + 1).padStart(2, "0")}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* CORE VALUES (moved after officers, tighter spacing) */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-dsa-charcoal tracking-tight">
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
                      <CardTitle className="mt-3 text-lg font-semibold text-dsa-charcoal">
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

        {/* MISSION + STORY */}
        <section id="mission" className="py-20 lg:py-28 relative">
          <div className="pointer-events-none absolute inset-0 opacity-60">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[900px] w-[900px] rounded-full bg-[radial-gradient(circle_at_center,rgba(200,16,46,0.10),transparent_70%)]" />
          </div>
          <div className="relative container mx-auto px-4">
            <div className="grid lg:grid-cols-12 gap-14 items-start">
              <div className="lg:col-span-5 space-y-8">
                <div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-dsa-charcoal tracking-tight mb-4">
                    Our Mission
                  </h2>
                  <p className="text-lg leading-relaxed text-neutral-700">
                    We exist to build bridges across difference through
                    meaningful dialogue, collaborative service, and
                    transformative student leadership formation.
                  </p>
                </div>
                <Card className="rounded-2xl border border-dsa-red/20 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/80">
                  <CardContent className="p-7 space-y-5">
                    <h3 className="text-lg font-semibold text-dsa-red">
                      Why It Matters
                    </h3>
                    <p className="text-sm leading-relaxed text-neutral-600">
                      Polarization and social fragmentation can shrink our sense
                      of community. We create intentional spaces where students
                      discover shared humanity and practice civic empathy.
                    </p>
                    <p className="text-sm leading-relaxed text-neutral-600">
                      Our approach blends reflection, skill-building, and
                      collaborative action—equipping students to listen deeply,
                      speak thoughtfully, and lead responsibly.
                    </p>
                  </CardContent>
                </Card>
              </div>
              <div className="lg:col-span-7 space-y-10">
                <Card className="rounded-2xl border border-neutral-200/70 bg-dsa-light-gray/40">
                  <CardContent className="p-8 space-y-5">
                    <h3 className="text-xl font-semibold text-dsa-charcoal">
                      Our Story
                    </h3>
                    <p className="text-base leading-relaxed text-neutral-700">
                      Founded in 2019 by students who believed conversation
                      could be a catalyst for change, DSA began as small
                      living-learning gatherings. Those early circles of trust
                      evolved into a campus-wide movement for inclusive
                      dialogue.
                    </p>
                    <p className="text-base leading-relaxed text-neutral-700">
                      Today we facilitate structured dialogues, coordinate
                      service partnerships, and mentor emerging student leaders.
                      What started as a handful of students has grown into a
                      community shaping campus culture one conversation at a
                      time.
                    </p>
                    <p className="text-base leading-relaxed text-neutral-700">
                      We continue to experiment, iterate, and learn—remaining
                      committed to hospitality, intellectual humility, and
                      building a more connected Houston community.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* PROGRAM PILLARS / WHAT WE DO */}
        <section className="py-20 lg:py-28 bg-dsa-light-gray/60">
          <div className="container mx-auto px-4">
            <div className="text-center mb-14">
              <h2 className="text-3xl lg:text-4xl font-bold text-dsa-charcoal tracking-tight mb-4">
                What We Do
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Programming that turns values into lived practice & sustained
                impact.
              </p>
            </div>
            <div className="grid gap-10 lg:grid-cols-3">
              {whatWeDo.map((activity) => {
                const Icon = activity.icon;
                return (
                  <Card
                    key={activity.title}
                    className="relative overflow-hidden rounded-2xl border border-neutral-200/70 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 hover:border-dsa-red/30 transition-colors"
                  >
                    <CardHeader className="relative">
                      <div className="h-16 w-16 rounded-2xl bg-dsa-red/10 flex items-center justify-center">
                        <Icon className="h-8 w-8 text-dsa-red" />
                      </div>
                      <CardTitle className="mt-6 text-xl font-semibold text-dsa-charcoal">
                        {activity.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="relative pt-0">
                      <CardDescription className="text-base leading-relaxed text-neutral-600">
                        {activity.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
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
