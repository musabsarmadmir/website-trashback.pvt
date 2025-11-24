import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/5 to-background">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-6 inline-block">
          <span className="text-primary font-semibold text-sm">Turn Waste Into Rewards</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
          Smart Waste Collection That Pays
        </h1>

        <p className="text-lg sm:text-xl text-foreground/70 mb-8 max-w-2xl mx-auto text-balance">
          Join TrashBack and earn rewards while helping the planet. Schedule pickups, sort your waste intelligently, and
          watch your impact grow.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Button size="lg" className="bg-primary hover:bg-primary/90 px-8">
            Schedule Your First Pickup
          </Button>
          <Button size="lg" variant="outline" className="px-8 bg-transparent">
            Learn More
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-4 sm:gap-8 text-center mt-16">
          <div>
            <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">5M+</div>
            <p className="text-sm text-foreground/60">Waste Items Collected</p>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">50K+</div>
            <p className="text-sm text-foreground/60">Active Users</p>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">1000T</div>
            <p className="text-sm text-foreground/60">CO₂ Saved</p>
          </div>
        </div>
      </div>
    </section>
  )
}
