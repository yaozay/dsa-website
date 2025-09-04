"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

export function AnnouncementBanner() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="bg-dsa-red text-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center space-x-4">
            <div className="text-sm font-medium">
              🎉 Next Event: General Body Meeting | Sep 9, 4:30 PM
            </div>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLScmoDPlPgBanm9-u1Vg7lQdKRiUH8U-K_kYDsC2eD_QBVT7TA/viewform"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="outline"
                size="sm"
                className="border-white text-white hover:bg-white hover:text-dsa-red bg-transparent"
              >
                RSVP
              </Button>
            </a>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsVisible(true)}
            className="text-white hover:bg-white/20"
            aria-label="Dismiss announcement"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
