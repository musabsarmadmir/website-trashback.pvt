"use client"

import { useEffect, useState } from "react"
import Header from "@/components/header"
import Hero from "@/components/sections/hero"
import HowItWorks from "@/components/sections/how-it-works"
import Incentives from "@/components/sections/incentives"
import ImpactMetrics from "@/components/sections/impact-metrics"
import Pricing from "@/components/sections/pricing"
import Contact from "@/components/sections/contact"
import Footer from "@/components/footer"

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0)
  // This is a client component (`"use client"` at the top), so it's safe
  // to assume we are mounted on the client. Remove `isMounted` state
  // and the synchronous setState-in-effect pattern to satisfy ESLint.

  useEffect(() => {
    const handleScroll = () => {
      try {
        if (typeof window === "undefined" || typeof document === "undefined") return

        const windowHeight = window.innerHeight || 0
        const scrollHeight = document.documentElement.scrollHeight || 0
        const scrollTop = window.scrollY || window.pageYOffset || 0

        if (scrollHeight === 0 || windowHeight === 0) {
          setScrollProgress(0)
          return
        }

        const totalScroll = Math.max(scrollHeight - windowHeight, 1)
        const progress = (scrollTop / totalScroll) * 100

        setScrollProgress(Math.min(Math.max(progress, 0), 100))
      } catch (error) {
        console.error("[v0] Scroll calculation error:", error)
        setScrollProgress(0)
      }
    }

    try {
      window.addEventListener("scroll", handleScroll, { passive: true })
      return () => {
        try {
          window.removeEventListener("scroll", handleScroll)
        } catch (e) {
          console.error("[v0] Error removing scroll listener:", e)
        }
      }
    } catch (error) {
      console.error("[v0] Error setting up scroll listener:", error)
    }
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="relative">
        <main className="relative z-10">
          <Hero />
          <HowItWorks />
          <Incentives />
          <ImpactMetrics />
          <Pricing />
          <Contact />
        </main>
      </div>

      <Footer />
    </div>
  )
}
