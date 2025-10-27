import { Button } from "@/components/ui/button";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Mail, Heart } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donate - Dialogue Student Association - UH",
  description:
    "Support DSA's mission of fostering dialogue, community service, and leadership development at the University of Houston.",
};

const zelleEmail = "donate@dsa-uh.org"; // placeholder
const venmoHandle = "@DSA-UH"; // placeholder
const gofundmeLink =
  "https://www.gofundme.com/f/help-restore-sight-support-cataract-surgeries-in-africa?utm_campaign=fp_sharesheet&utm_content=amp13_c&utm_medium=customer&utm_source=copy_link&lang=en_US&attribution_id=sl%3Ab4bd1beb-7571-4d0c-9276-92a638bf9421&ts=1756225240";

export default function DonatePage() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-white before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_25%_20%,rgba(220,38,38,0.18),transparent_70%)] before:z-0">
          <div className="relative z-10 container mx-auto px-4 pt-24 lg:pt-32 pb-20">
            <div className="max-w-5xl">
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-left">
                <span className="bg-gradient-to-r from-dsa-red via-red-500 to-dsa-red bg-clip-text text-transparent">
                  "Support
                </span>
                <br />
                Our Mission"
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

        {/* Donation Options Section */}
        <section id="donate-now" className="py-20 bg-dsa-light-gray lg:py-28">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
              
              {/* GoFundMe Card */}
              <div className="border-2 h-full bg-white rounded-3xl p-10 text-center shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-dsa-red/10">
                  <Heart className="h-10 w-10 text-dsa-red" />
                </div>
                <h3 className="text-3xl font-bold text-black">
                  Support on GoFundMe
                </h3>
                <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                  Help restore sight for patients in Africa — a single{" "}
                  <span className="font-semibold text-dsa-red">$120 cataract surgery</span>{" "}
                  can change a life forever.
                </p>
                <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                  Your donation supports Embrace Relief’s{" "}
                  <span className="italic">Cure Cataract Program</span>, which has already
                  helped over <span className="font-semibold">40,000 people</span> regain
                  their vision and independence.
                </p>
                <div className="mt-8">
                  <Button
                    asChild
                    className="rounded-xl bg-dsa-red hover:bg-dsa-red/90 text-white font-semibold"
                  >
                    <Link href={gofundmeLink} target="_blank">
                      Donate on GoFundMe
                    </Link>
                  </Button>
                </div>
              </div>


              {/* Zelle & Venmo Card */}
              <div className="border-2 h-full bg-white rounded-3xl p-10 text-center shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-dsa-red/10">
                  <Mail className="h-10 w-10 text-dsa-red" />
                </div>
                <h3 className="text-3xl font-bold text-black">
                  Donate via Zelle or Venmo
                </h3>
                <p className="mt-4 text-lg text-muted-foreground">
                  Send your donation through your preferred method:
                </p>

                <div className="mt-8 space-y-6">
                  <div>
                    <p className="text-2xl font-bold text-black">Zelle</p>
                    <p className="text-lg font-semibold mt-1">
                      <a
                        href={`mailto:${zelleEmail}`}
                        className="underline decoration-dsa-red/50 underline-offset-4"
                      >
                        {zelleEmail}
                      </a>
                    </p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-black">Venmo</p>
                    <p className="text-lg font-semibold text-muted-foreground mt-1">
                      {venmoHandle} (placeholder)
                    </p>
                  </div>
                </div>
              </div>

            </div>

            <p className="mt-10 text-center text-sm text-muted-foreground">
              Prefer another method?{" "}
              <Link
                href="/contact"
                className="underline underline-offset-2 text-muted-foreground hover:text-dsa-red transition-colors duration-200"
              >
                Contact us
              </Link>{" "}
              and we’ll help.
            </p>


          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
