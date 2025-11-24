"use client"

export default function ImpactMetrics() {
  const metrics = [
    { label: "Plastic Bottles Diverted", value: "2.3M", unit: "pieces" },
    { label: "CO₂ Emissions Reduced", value: "1000+", unit: "metric tons" },
    { label: "Water Saved", value: "50M", unit: "liters" },
    { label: "Jobs Created", value: "500+", unit: "positions" },
  ]

  return (
    <section id="impact" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Impact</h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">Together, we&apos;re creating a more sustainable future</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <div key={index} className="bg-card border border-border rounded-lg p-8 text-center">
              <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">{metric.value}</div>
              <p className="text-sm text-foreground/60 mb-3">{metric.unit}</p>
              <p className="font-semibold text-foreground">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
