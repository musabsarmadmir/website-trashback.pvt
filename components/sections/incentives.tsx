export default function Incentives() {
  const rewards = [
    {
      title: "Earn Points",
      description: "Get 10 points per kg of waste collected and sorted.",
      icon: "🎯",
    },
    {
      title: "Redeem Rewards",
      description: "Convert points into discounts at partner retailers.",
      icon: "🎁",
    },
    {
      title: "Track Impact",
      description: "See your environmental impact in real-time.",
      icon: "🌍",
    },
    {
      title: "Unlock Badges",
      description: "Achieve milestones and unlock exclusive community badges.",
      icon: "🏆",
    },
  ]

  return (
    <section id="incentives" className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Incentive System</h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Every action counts. Earn rewards while making a difference.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rewards.map((reward, index) => (
            <div key={index} className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition">
              <div className="text-4xl mb-4">{reward.icon}</div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{reward.title}</h3>
              <p className="text-foreground/60">{reward.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
