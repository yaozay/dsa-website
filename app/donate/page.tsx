import { Button } from "@/components/ui/button";
import { Footer } from "@/components/footer";
import { Mail, Heart } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donate - Dialogue Student Association - UH",
  description:
    "Support DSA's mission of fostering dialogue, community service, and leadership development at the University of Houston.",
};

const gofundmeLink =
  "https://www.gofundme.com/f/help-restore-sight-support-cataract-surgeries-in-africa?utm_campaign=fp_sharesheet&utm_content=amp13_c&utm_medium=customer&utm_source=copy_link&lang=en_US&attribution_id=sl%3Ab4bd1beb-7571-4d0c-9276-92a638bf9421&ts=1756225240";

export default function DonatePage() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <section className="page-hero">
          <div className="site-container relative z-10 py-20 sm:py-28 lg:py-32">
            <div className="max-w-3xl">
              <p className="eyebrow">Support DSA</p>
              <h1 className="mt-7 text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.055em] text-[#171717] sm:text-6xl lg:text-7xl">
                Invest in a more connected community.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-[#625e59] sm:text-xl">
                Your generosity sustains student-led dialogue, inclusive
                leadership development, and service projects that build trust
                across our campus community.
              </p>
              <div className="mt-10 flex flex-wrap gap-4 items-center">
                <Button
                  asChild
                  className="h-12 rounded-full bg-dsa-red px-7 font-semibold hover:bg-[#a90d27]"
                >
                  <Link href="#donate-now">Donate Now</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Donation Options Section */}
        <section id="donate-now" className="bg-dsa-light-gray py-20 lg:py-28">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
              
              {/* GoFundMe Card */}
              <div className="h-full rounded-3xl border border-black/[0.08] bg-white p-10 text-center shadow-[0_16px_50px_rgba(30,20,20,0.06)]">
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
                  Your donation supports Embrace Relief's{" "}
                  <span className="italic">Cure Cataract Program</span>, which has already
                  helped over <span className="font-semibold">40,000 people</span> regain
                  their vision and independence.
                </p>
                <div className="mt-8">
                  <Button
                    asChild
                    className="rounded-full bg-dsa-red px-6 text-white font-semibold hover:bg-[#a90d27]"
                  >
                    <Link href={gofundmeLink} target="_blank">
                      Donate on GoFundMe
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Additional Donation Methods Card */}
              <div className="h-full rounded-3xl border border-black/[0.08] bg-white p-10 text-center shadow-[0_16px_50px_rgba(30,20,20,0.06)]">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-dsa-red/10">
                  <Mail className="h-10 w-10 text-dsa-red" />
                </div>
                <h3 className="text-3xl font-bold text-black">
                  Other Ways to Give
                </h3>
                <p className="mt-4 text-lg text-muted-foreground">
                  We're setting up additional donation methods to make giving easier.
                </p>

                <div className="mt-8 space-y-6">
                  <div className="p-6 bg-neutral-50 rounded-2xl">
                    <p className="text-xl font-bold text-black mb-2">Coming Soon</p>
                    <p className="text-base text-muted-foreground">
                      Additional payment methods are currently being set up. Check back soon or contact us for alternative donation options.
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <Button
                    asChild
                    variant="outline"
                    className="rounded-full"
                  >
                    <Link href="/contact">
                      Contact Us
                    </Link>
                  </Button>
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
              and we'll help.
            </p>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
