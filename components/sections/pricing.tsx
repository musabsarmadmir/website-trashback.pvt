import { Button } from "@/components/ui/button"

export default function Pricing() {
  const plans = [
    {
      name: "Individual",
      price: "Free",
      description: "Perfect for getting started",
      features: ["Monthly pickups", "Basic sorting guide", "Reward points system", "Mobile app access"],
    },
    {
      name: "Pro",
      price: "$4.99",
      period: "/month",
      description: "For serious waste warriors",
      features: [
        "Weekly pickups",
        "AI sorting assistant",
        "Priority support",
        "Exclusive rewards",
        "Advanced analytics",
      ],
      highlight: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For organizations",
      features: [
        "Unlimited pickups",
        "Custom solutions",
        "Dedicated account manager",
        "API access",
        "White label options",
      ],
    },
  ]

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Simple Pricing</h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">Choose the plan that fits your needs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-lg border transition ${
                plan.highlight ? "border-primary bg-primary/5 scale-105" : "border-border bg-card"
              } p-8`}
            >
              <h3 className="text-xl font-bold text-foreground mb-2">{plan.name}</h3>
              <p className="text-foreground/60 text-sm mb-6">{plan.description}</p>

              <div className="mb-6">
                <div className="text-4xl font-bold text-foreground">{plan.price}</div>
                {plan.period && <p className="text-foreground/60 text-sm">{plan.period}</p>}
              </div>

              <Button
                className={`w-full mb-8 ${plan.highlight ? "bg-primary hover:bg-primary/90" : ""}`}
                variant={plan.highlight ? "default" : "outline"}
              >
                Get Started
              </Button>

              <ul className="space-y-3">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-2 text-sm text-foreground/60">
                    <span className="text-primary mt-1">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
