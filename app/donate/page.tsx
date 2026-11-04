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
          <div className="site-container py-20 sm:py-24 lg:py-28">
            <div className="max-w-3xl">
              <p className="eyebrow">Support DSA</p>
              <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[1.04] tracking-[-0.035em] text-[#28231f] sm:text-6xl">
                Invest in a more connected community.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#625b55] sm:text-xl">
                Your generosity sustains student-led dialogue, inclusive
                leadership development, and service projects that build trust
                across our campus community.
              </p>
              <div className="mt-10 flex flex-wrap gap-4 items-center">
                <Button
                  asChild
                  className="h-12 rounded-md bg-dsa-red px-6 font-semibold hover:bg-[#a20d29]"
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
              <div className="h-full border border-black/10 bg-white p-8 text-left sm:p-10">
                <div className="mb-6 flex h-12 w-12 items-center justify-center border border-dsa-red/20 text-dsa-red">
                  <Heart className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-3xl text-[#28231f]">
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
                    className="rounded-md bg-dsa-red px-6 text-white font-semibold hover:bg-[#a20d29]"
                  >
                    <Link href={gofundmeLink} target="_blank">
                      Donate on GoFundMe
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Additional Donation Methods Card */}
              <div className="h-full border border-black/10 bg-white p-8 text-left sm:p-10">
                <div className="mb-6 flex h-12 w-12 items-center justify-center border border-dsa-red/20 text-dsa-red">
                  <Mail className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-3xl text-[#28231f]">
                  Other Ways to Give
                </h3>
                <p className="mt-4 text-lg text-muted-foreground">
                  We're setting up additional donation methods to make giving easier.
                </p>

                <div className="mt-8 space-y-6">
                  <div className="border-l-2 border-dsa-red bg-[#f5eee5] p-6">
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
                    className="rounded-md"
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
