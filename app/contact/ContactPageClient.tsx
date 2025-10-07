"use client";

import type React from "react";
import { SiGroupme } from "react-icons/si";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Instagram, Linkedin, CheckCircle, AlertCircle } from "lucide-react";
import Link from "next/link";

type FormData = {
  name: string;
  email: string;
  subject: string;
  interest: string;
  message: string;
};

type FormStatus = "idle" | "loading" | "success" | "error";

const contactInfo = [
  {
    icon: SiGroupme,
    label: "Groupme",
    value: "Click Here to join our GroupMe!",
    href: "https://groupme.com/join_group/104271311/WYwXCI9J",
  },
];

const socialLinks = [
  {
    name: "Instagram",
    href: "https://instagram.com/uh_dsa",
    icon: Instagram,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/company/dsauh",
    icon: Linkedin,
  },
];

export default function ContactPageClient() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    interest: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    } else if (formData.subject.trim().length < 2) {
      newErrors.subject = "Subject must be at least 2 characters";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters long";
    } else if (formData.message.trim().length > 1000) {
      newErrors.message = "Message must be less than 1000 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setFormStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(formData),
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        let errBody: any = null;
        try {
          errBody = await response.json();
        } catch {}
        console.error("Contact submit failed:", response.status, errBody);
        setFormStatus("error");
        return;
      }

      setFormStatus("success");
    } catch (error) {
      console.error("Unexpected error:", error);
      setFormStatus("error");
    }
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* Hero Section (modern white variant with radial gradient bursts) */}
        <section className="relative overflow-hidden bg-white">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-40 -left-32 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle_at_center,rgba(200,16,46,0.18),transparent_65%)]" />
            <div className="absolute top-1/3 -right-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(200,16,46,0.12),transparent_70%)]" />
            <div className="absolute bottom-[-180px] left-1/4 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(200,16,46,0.14),transparent_68%)]" />
            <div className="absolute top-10 right-1/3 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(200,16,46,0.10),transparent_70%)]" />
          </div>
          <div className="relative container mx-auto px-4 pt-24 lg:pt-32 pb-20">
            <div className="max-w-3xl">
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-left">
                  <span className="bg-gradient-to-r from-dsa-red via-red-500 to-dsa-red bg-clip-text text-transparent">
                    "Let’s Keep the
                  </span>
                  <br />
                  Conversation Going"
            </h1>
              <p className="mt-6 text-base lg:text-lg text-neutral-700 font-medium leading-relaxed max-w-2xl">
                Ready to connect, collaborate, or learn more? Reach out—whether
                you're a prospective member, campus partner, or just curious
                about what we do.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form and Info */}
        <section id="contact-form" className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-2">
              {/* Contact Form */}
              <div>
                <Card className="border-2 h-full bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-2xl text-dsa-charcoal">
                      Send us an email
                    </CardTitle>
                    <CardDescription>
                      Fill out the form below and we'll get back to you as soon
                      as possible.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {formStatus === "success" && (
                      <Alert className="mb-6 border-green-200 bg-green-50">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <AlertDescription className="text-green-800">
                          Thank you for your message! We'll get back to you
                          within 24-48 hours.
                        </AlertDescription>
                      </Alert>
                    )}

                    {formStatus === "error" && (
                      <Alert className="mb-6 border-red-200 bg-red-50">
                        <AlertCircle className="h-4 w-4 text-red-600" />
                        <AlertDescription className="text-red-800">
                          Please fill out all the sections.
                        </AlertDescription>
                      </Alert>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="name">Name *</Label>
                          <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) =>
                              handleInputChange("name", e.target.value)
                            }
                            className={errors.name ? "border-red-500" : ""}
                            placeholder="Your full name"
                          />
                          {errors.name && (
                            <p className="text-sm text-red-600">
                              {errors.name}
                            </p>
                          )}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) =>
                              handleInputChange("email", e.target.value)
                            }
                            className={errors.email ? "border-red-500" : ""}
                            placeholder="your.email@uh.edu"
                          />
                          {errors.email && (
                            <p className="text-sm text-red-600">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="subject">Subject *</Label>
                        <Input
                          id="subject"
                          value={formData.subject}
                          onChange={(e) =>
                            handleInputChange("subject", e.target.value)
                          }
                          className={errors.subject ? "border-red-500" : ""}
                          placeholder="What's this about?"
                        />
                        {errors.subject && (
                          <p className="text-sm text-red-600">
                            {errors.subject}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="interest">I'm interested in *</Label>
                        <Select
                          value={formData.interest}
                          onValueChange={(value) =>
                            handleInputChange("interest", value)
                          }
                        >
                          <SelectTrigger
                            className={errors.interest ? "border-red-500" : ""}
                          >
                            <SelectValue placeholder="Select your interest" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="join">
                              Joining DSA as a member
                            </SelectItem>
                            <SelectItem value="volunteer">
                              Volunteering for events
                            </SelectItem>
                            <SelectItem value="partner">
                              Partnership/Sponsorship opportunities
                            </SelectItem>
                            <SelectItem value="general">
                              General inquiry
                            </SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.interest && (
                          <p className="text-sm text-red-600">
                            {errors.interest}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          value={formData.message}
                          onChange={(e) =>
                            handleInputChange("message", e.target.value)
                          }
                          className={`min-h-70 ${
                            errors.message ? "border-red-500" : ""
                          }`}
                          placeholder="Tell us more about your interest or question..."
                        />
                        {errors.message && (
                          <p className="text-sm text-red-600">
                            {errors.message}
                          </p>
                        )}
                      </div>
                      <input
                        type="text"
                        name="website"
                        className="hidden"
                        tabIndex={-1}
                        autoComplete="off"
                      />
                      <Button
                        type="submit"
                        className="w-full bg-dsa-red hover:bg-dsa-red/90"
                        disabled={formStatus === "loading"}
                      >
                        {formStatus === "loading"
                          ? "Sending..."
                          : "Send Message"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Right column: Become a Member + FAQ aligned */}
              <div className="flex flex-col h-full space-y-12">
                {/* Become a Member */}
                <Card className="border-2 h-full bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-2xl text-dsa-charcoal">
                      Become a Member
                    </CardTitle>
                    <CardDescription>
                      Stay updated on events, opportunities, and more by joining
                      our GroupMe and following us online.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <Link
                        href={contactInfo[0].href}
                        className="flex items-center gap-3 w-full px-4 py-3 border rounded-lg bg-dsa-red/10 text-dsa-red hover:bg-dsa-red hover:text-white transition-colors"
                      >
                        <SiGroupme className="h-5 w-5" />
                        <span className="font-medium">Join our GroupMe</span>
                      </Link>

                      <div>
                        <h3 className="text-lg font-semibold text-dsa-charcoal mb-4">
                          Follow us
                        </h3>
                        <div className="space-y-4">
                          {socialLinks.map((social) => {
                            const Icon = social.icon;
                            return (
                              <Link
                                key={social.name}
                                href={social.href}
                                className="flex items-center gap-3 w-full px-4 py-3 border rounded-lg bg-dsa-red/10 text-dsa-red hover:bg-dsa-red hover:text-white transition-colors"
                              >
                                <Icon className="h-5 w-5" />
                                <span className="font-medium">
                                  Follow on {social.name}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* FAQ */}
                {/* FAQ */}
                <Card className="border-2 h-full bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-2xl text-dsa-charcoal">
                      FAQ
                    </CardTitle>
                    <CardDescription>
                      Quick answers to common questions about joining DSA.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      {[
                        {
                          q: "💸 Does it cost anything to join?",
                          a: "No, it’s free!",
                        },
                        {
                          q: "🎓 Do I need experience?",
                          a: "Not at all — just bring your interest.",
                        },
                        {
                          q: "📅 How often are meetings?",
                          a: "Weekly or bi-weekly depending on the semester.",
                        },
                      ].map((faq, index) => (
                        <div
                          key={index}
                          className="group relative flex items-center w-full px-4 py-3 border rounded-lg bg-dsa-red/10 text-dsa-charcoal hover:bg-dsa-red hover:text-white transition-colors cursor-pointer"
                        >
                          <span className="font-medium">{faq.q}</span>
                          {/* Hover answer */}
                          <div className="absolute inset-0 flex items-center justify-center text-center px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-dsa-red text-white rounded-lg">
                            <span className="text-sm">{faq.a}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
