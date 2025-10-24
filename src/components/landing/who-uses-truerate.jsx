export default function WhoUsesTrueRate() {
  const customers = [
    {
      title: "Self-Serve Merchants (Stripe)",
      description: "E-commerce • SaaS • Subscriptions • Professional services",
      highlight: "B2B businesses processing commercial cards",
      details: "Automated monthly analysis",
      price: "$500–$1,500/mo",
    },
    {
      title: "Enterprise Merchants (CSV)",
      description: "Large merchants on Worldpay/Fiserv/Global • Multi-location • Healthcare • Universities",
      highlight: "B2B organizations with heavy card volume",
      details: "Full-service analysis, dedicated support",
      price: "$2,500–$5,000/mo",
    },
    {
      title: "Platforms (Custom)",
      description:
        "GovTech: Tyler, PayIt, Paymentus\nMoR: Paddle, FastSpring\nDistribution: Toast, Lightspeed, BigCommerce",
      highlight: "Multi-merchant dashboards & custom reporting",
      details: "",
      price: "$5K–$15K/mo",
    },
  ]

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-gray-900 mb-12">Who Uses TrueRate</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {customers.map((customer, index) => (
            <div
              key={index}
              className="p-8 bg-white rounded-xl border-2 border-orange-200 hover:border-orange-400 transition flex flex-col"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-3">{customer.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{customer.description}</p>
              <div className="mb-4 pb-4 border-b border-gray-200">
                <p className="text-gray-900 font-semibold text-sm">{customer.highlight}</p>
                {customer.details && <p className="text-gray-600 text-sm">{customer.details}</p>}
              </div>
              <p className="text-orange-600 font-bold text-lg mb-6">{customer.price}</p>
              <button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-semibold text-sm transition">
                Start Free Trial
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
