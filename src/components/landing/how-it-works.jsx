export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Connect or Upload",
      description:
        "For Stripe (Automated): OAuth, automatic updates, no manual work\nFor Other Processors: CSV upload monthly, analysis in 24 hrs, dashboard report",
    },
    {
      number: "02",
      title: "Monthly Analysis",
      description:
        "Our rules engine detects interchange inefficiencies, timing issues, data gaps, and CEDP risks across all transactions — especially for B2B businesses, where commercial cards can add significant hidden costs.",
    },
    {
      number: "03",
      title: "Optimization Reports",
      description:
        "Issue breakdown by category\nCost impact per issue\nTransaction-level drill-down\nMonth-over-month trends\nAlerts when new issues emerge",
    },
    {
      number: "04",
      title: "You Take Action",
      description:
        "Use our data to work with your processor, update your checkout or capture timing, and track results over time.",
    },
  ]

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-foreground border-t-4 border-none border-b-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-gray-900 mb-12">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {steps.map((step) => (
            <div key={step.number} className="flex flex-col items-center justify-start">
              <div className="flex items-center justify-center w-16 h-16 rounded-full border-2 border-accent mb-4">
                <span className="w-[75%] h-[75%] font-bold common_button_style_to_r bg-clip-text text-xl text-transparent cursor-pointer shadow-md shadow-accent rounded-full text-center content-center">{step.number}</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line text-center">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
