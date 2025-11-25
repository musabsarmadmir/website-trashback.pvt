"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function Contact() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setEmail("")
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Ready to Make a Difference?</h2>
        <p className="text-foreground/60 mb-8">Join our community of waste warriors and start earning rewards today.</p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <Button type="submit" className="bg-primary hover:bg-primary/90 px-8">
            Get Started
          </Button>
        </form>

        {submitted && <p className="text-primary text-sm font-semibold">Thanks! Check your email for next steps.</p>}

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12">
          <div>
            <p className="font-semibold text-foreground mb-1">Email</p>
            <p className="text-sm text-foreground/60">l235526@lhr.nu.edu.pk</p>
          </div>
          <div>
            <p className="font-semibold text-foreground mb-1">Phone</p>
            <p className="text-sm text-foreground/60">+92 (329) 087-8920</p>
          </div>
          <div>
            <p className="font-semibold text-foreground mb-1">Location</p>
            <p className="text-sm text-foreground/60">852, Block-B, Faisal Town, Lahore, Punjab 54000, Pakistan</p>
          </div>
        </div>
      </div>
    </section>
  )
}
