export default function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Schedule",
      description: "Book a pickup at your convenience through our app or website.",
    },
    {
      number: "2",
      title: "Collect",
      description: "Gather your recyclables in one of our provided collection bags.",
    },
    {
      number: "3",
      title: "Sort",
      description: "Our AI helps categorize materials for optimal recycling.",
    },
    {
      number: "4",
      title: "Reward",
      description: "Earn points instantly redeemable for discounts and rewards.",
    },
  ]

  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">How TrashBack Works</h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            A simple, seamless process to recycle smarter and earn rewards
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-card border border-border rounded-lg p-6 h-full">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-4">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-foreground/60">{step.description}</p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border transform -translate-y-1/2" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
