import type { Metadata } from "next"
import EventsPageClient from "./EventsPageClient"

export const metadata: Metadata = {
  title: "Events - Dialogue Student Association - UH",
  description:
    "Join DSA events including dialogue nights, community service projects, and leadership workshops at the University of Houston.",
}

export default function EventsPage() {
  return <EventsPageClient />
}
