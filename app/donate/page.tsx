import { Button } from "@/components/ui/button";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Mail } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donate - Dialogue Student Association - UH",
  description:
    "Support DSA's mission of fostering dialogue, community service, and leadership development at the University of Houston.",
};

const zelleEmail = "donate@dsa-uh.org"; // temporary placeholder per request

export default function DonatePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main>
        {/* Hero Section (modern white variant with radial bursts) */}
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
                Support Our Mission
              </h1>
              <p className="mt-6 text-base lg:text-lg text-neutral-700 font-medium leading-relaxed max-w-2xl">
                Your generosity sustains student-led dialogue, inclusive
                leadership development, and service projects that build trust
                across our campus community.
              </p>
              <div className="mt-10 flex flex-wrap gap-4 items-center">
                <Button
                  asChild
                  className="rounded-xl bg-dsa-red hover:bg-dsa-red/90"
                >
                  <Link href="#donate-now">Donate Now</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Enlarged Zelle box */}
        <section id="donate-now" className="py-20 bg-dsa-light-gray lg:py-28">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="rounded-3xl border-4 border-dashed border-dsa-red/50 bg-white p-10 text-center shadow-lg">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-dsa-red/10">
                  <Mail className="h-10 w-10 text-dsa-red" />
                </div>
                <h3 className="text-3xl font-bold text-dsa-charcoal">
                  Donate via Zelle
                </h3>
                <p className="mt-4 text-lg text-muted-foreground">
                  Send your donation to:
                </p>
                <p className="mt-5 text-2xl font-semibold tracking-wide">
                  <a
                    href={`mailto:${zelleEmail}`}
                    className="underline decoration-dsa-red/50 underline-offset-4"
                  >
                    {zelleEmail}
                  </a>
                </p>
              </div>
              <p className="mt-6 text-center text-sm text-muted-foreground">
                Prefer another method?{" "}
                <a href="#contact" className="underline">
                  Contact us
                </a>{" "}
                and we’ll help.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
