"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Mail, Phone, MapPin, Instagram, Linkedin, CheckCircle, AlertCircle } from "lucide-react"
import Link from "next/link"

type FormData = {
  name: string
  email: string
  subject: string
  interest: string
  message: string
}

type FormStatus = "idle" | "loading" | "success" | "error"

const contactInfo = [
  {
    icon: Phone,
    label: "Groupme",
    value: "Click Here to join our GroupMe!",
    href: "mailto:info@dsauh.org",
  },
]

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
]

export default function ContactPageClient() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    interest: "",
    message: "",
  })
  const [formStatus, setFormStatus] = useState<FormStatus>("idle")
  const [errors, setErrors] = useState<Partial<FormData>>({})

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {}

    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address"
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required"
    } else if (formData.subject.trim().length < 2) {
      newErrors.subject = "Subject must be at least 2 characters"
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required"
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters long"
    } else if (formData.message.trim().length > 1000) {
      newErrors.message = "Message must be less than 1000 characters"
    }


    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    if (!validateForm()) {
      return;
    }
  
    setFormStatus("loading");
  
    try {
      // TODO: Replace with actual API endpoint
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
  }

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-dsa-red to-dsa-red/80 text-white min-h-[400px] flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl font-bold mb-6 lg:text-6xl">Contact Us</h1>
              <p className="text-xl leading-relaxed lg:text-2xl">
                Ready to join our community? Have questions? We'd love to hear from you.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form and Info */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-2">
              {/* Contact Form */}
              <div>
                <Card className="border-2">
                  <CardHeader>
                    <CardTitle className="text-2xl text-dsa-charcoal">Send us an email</CardTitle>
                    <CardDescription>
                      Fill out the form below and we'll get back to you as soon as possible.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {formStatus === "success" && (
                      <Alert className="mb-6 border-green-200 bg-green-50">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <AlertDescription className="text-green-800">
                          Thank you for your message! We'll get back to you within 24-48 hours.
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
                            onChange={(e) => handleInputChange("name", e.target.value)}
                            className={errors.name ? "border-red-500" : ""}
                            placeholder="Your full name"
                          />
                          {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            className={errors.email ? "border-red-500" : ""}
                            placeholder="your.email@uh.edu"
                          />
                          {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="subject">Subject *</Label>
                        <Input
                          id="subject"
                          value={formData.subject}
                          onChange={(e) => handleInputChange("subject", e.target.value)}
                          className={errors.subject ? "border-red-500" : ""}
                          placeholder="What's this about?"
                        />
                        {errors.subject && <p className="text-sm text-red-600">{errors.subject}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="interest">I'm interested in *</Label>
                        <Select
                          value={formData.interest}
                          onValueChange={(value) => handleInputChange("interest", value)}
                        >
                          <SelectTrigger className={errors.interest ? "border-red-500" : ""}>
                            <SelectValue placeholder="Select your interest" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="join">Joining DSA as a member</SelectItem>
                            <SelectItem value="volunteer">Volunteering for events</SelectItem>
                            <SelectItem value="partner">Partnership/Sponsorship opportunities</SelectItem>
                            <SelectItem value="general">General inquiry</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.interest && <p className="text-sm text-red-600">{errors.interest}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          value={formData.message}
                          onChange={(e) => handleInputChange("message", e.target.value)}
                          className={`min-h-32 ${errors.message ? "border-red-500" : ""}`}
                          placeholder="Tell us more about your interest or question..."
                        />
                        {errors.message && <p className="text-sm text-red-600">{errors.message}</p>}
                      </div>
                      <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
                      <Button
                        type="submit"
                        className="w-full bg-dsa-red hover:bg-dsa-red/90"
                        disabled={formStatus === "loading"}
                      >
                        {formStatus === "loading" ? "Sending..." : "Send Message"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-dsa-charcoal mb-6">Get in touch</h2>
                  <div className="space-y-4">
                    {contactInfo.map((info) => {
                      const Icon = info.icon
                      return (
                        <div key={info.label} className="flex items-start gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-dsa-red/10">
                            <Icon className="h-6 w-6 text-dsa-red" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-dsa-charcoal">{info.label}</h3>
                            <Link
                              href={info.href}
                              className="text-muted-foreground hover:text-dsa-red transition-colors focus:text-dsa-red focus:outline-none focus:ring-2 focus:ring-dsa-red focus:ring-offset-2"
                            >
                              {info.value}
                            </Link>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Social Media */}
                <div>
                  <h3 className="text-lg font-semibold text-dsa-charcoal mb-4">Follow us</h3>
                  <div className="flex space-x-4">
                    {socialLinks.map((social) => {
                      const Icon = social.icon
                      return (
                        <Link
                          key={social.name}
                          href={social.href}
                          className="flex h-12 w-12 items-center justify-center rounded-full bg-dsa-red/10 text-dsa-red hover:bg-dsa-red hover:text-white transition-colors focus:bg-dsa-red focus:text-white focus:outline-none focus:ring-2 focus:ring-dsa-red focus:ring-offset-2"
                          aria-label={social.name}
                        >
                          <Icon className="h-6 w-6" />
                        </Link>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        
      </main>

      <Footer />
    </div>
  )
}
