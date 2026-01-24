import Link from "next/link";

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
      description:
        "Large merchants on Worldpay/Fiserv/Global • Multi-location • Healthcare • Universities",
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
  ];

  return (
    <section className="py-16 md:py-24 px-3 sm:px-5 lg:px-7 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-gray-900 mb-12">
          Who Uses TrueRate
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {customers.map((customer, index) => (
            <div
              key={index}
              className="p-8 bg-white rounded-xl border-2 shadow-md shadow-accent/40 transition flex flex-col"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                {customer.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {customer.description}
              </p>
              <div className="mb-4 pb-4 border-b border-gray-200">
                <p
                  className={
                    customer.details
                      ? "text-lg font-bold text-gray-900 mb-3"
                      : "text-gray-600 text-sm leading-relaxed mb-4"
                  }
                >
                  {customer.highlight}
                </p>
                {customer.details && (
                  <p className="text-gray-600 text-sm">{customer.details}</p>
                )}
              </div>

              {/* Footer section pinned to bottom */}
              <div className="mt-auto flex flex-col gap-3">
                <p className="text-accent font-bold text-lg">
                  {customer.price}
                </p>
                <Link
                  href="/signin"
                  className="common_button_style_to_b cursor-pointer text-center"
                >
                  Start Free Trial
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
