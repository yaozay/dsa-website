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
        <section className="page-hero">
          <div className="site-container py-20 sm:py-24 lg:py-28">
            <div className="max-w-3xl">
              <p className="eyebrow">Contact & join</p>
              <h1 className="mt-6 max-w-2xl font-serif text-5xl leading-[1.04] tracking-[-0.035em] text-[#28231f] sm:text-6xl">
                Let’s keep the conversation going.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#625b55] sm:text-xl">
                Ready to connect, collaborate, or learn more? Reach out—whether
                you're a prospective member, campus partner, or just curious
                about what we do.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form and Info */}
        <section id="contact-form" className="bg-white py-20 lg:py-28">
          <div className="site-container">
            <div className="grid gap-12 lg:grid-cols-2">
              {/* Contact Form */}
              <div>
                <Card className="h-full rounded-lg border border-black/10 bg-white shadow-none">
                  <CardHeader>
                    <CardTitle className="text-2xl text-black">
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
                              Community service opportunities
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
                        className="w-full rounded-md bg-dsa-red hover:bg-[#a20d29]"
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
                <Card className="h-full rounded-lg border border-black/10 bg-[#f5eee5] shadow-none">
                  <CardHeader>
                    <CardTitle className="text-2xl text-black">
                      Become a Member
                    </CardTitle>
                    <CardDescription>
                      Stay connected with DSA opportunities and community updates
                      by joining our GroupMe and following us online.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <Link
                        href={contactInfo[0].href}
                        className="flex w-full items-center gap-3 border-b border-black/10 bg-white px-4 py-3 text-dsa-red transition-colors hover:bg-[#fbfaf7]"
                      >
                        <SiGroupme className="h-5 w-5" />
                        <span className="font-medium">Join our GroupMe</span>
                      </Link>

                      <div>
                        <h3 className="text-lg font-semibold text-black mb-4">
                          Follow us
                        </h3>
                        <div className="space-y-4">
                          {socialLinks.map((social) => {
                            const Icon = social.icon;
                            return (
                              <Link
                                key={social.name}
                                href={social.href}
                                className="flex w-full items-center gap-3 border-b border-black/10 bg-white px-4 py-3 text-dsa-red transition-colors hover:bg-[#fbfaf7]"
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

                <Card className="h-full rounded-lg border border-black/10 bg-[#f5eee5] shadow-none">
                  <CardHeader>
                    <CardTitle className="text-2xl text-black">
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
                          a: "Not at all! Just bring your interest.",
                        },
                        {
                          q: "📅 How can I stay informed?",
                          a: "Join our GroupMe and follow DSA online for current updates.",
                        },
                      ].map((faq, index) => (
                        <div key={index} className="border-b border-black/10 bg-white px-4 py-4 last:border-0">
                          <p className="font-medium text-[#2d2925]">{faq.q}</p>
                          <p className="mt-2 text-sm leading-6 text-[#6e6761]">{faq.a}</p>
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
