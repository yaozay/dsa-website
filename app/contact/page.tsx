import type { Metadata } from "next"
import ContactPageClient from "./ContactPageClient"

export const metadata: Metadata = {
  title: "Contact Us - Dialogue Student Association - UH",
  description:
    "Get in touch with DSA at the University of Houston. Join our organization, volunteer, or partner with us.",
}

export default function ContactPage() {
  return <ContactPageClient />
}
