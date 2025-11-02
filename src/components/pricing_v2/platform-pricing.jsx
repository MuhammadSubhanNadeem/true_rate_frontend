export default function PlatformPricing() {
  const platforms = [
    {
      title: "Distribution Platforms",
      subtitle: "(Pass-Through / Referral)",
      details: [
        {
          label: "Integration:",
          value: "Referral links, API, or native app integration",
        },
        {
          label: "Option A:",
          value: "Platform earns 20-30% of merchant fees",
        },
        {
          label: "Option B:",
          value: "Platform pays wholesale ($2K- $5K/month for 100 merchants)",
        },
        {
          label: "Who:",
          value: "Shopify, Toast, Lightspeed, BigCommerce",
        },
      ],
      buttonText: "Discuss Partnership",
    },
    {
      title: "MoR Platforms",
      subtitle: "(Merchant of Record)",
      details: [
        {
          label: "Integration:",
          value: "Stripe API or monthly CSV",
        },
        {
          label: "Pricing:",
          value: "$2,500–$5,000/month base + 10% of verified savings",
        },
        {
          label: "Why hybrid:",
          value: "Aligns incentives while keeping costs predictable",
        },
        {
          label: "Who:",
          value: "Paddle, FastSpring, Gumroad, Kajabi",
        },
        {
          label: "Cap:",
          value: "$7K/month",
        },
      ],
      buttonText: "Request Demo",
    },
    {
      title: "GovTech Platforms",
      subtitle: "(PayFacs)",
      details: [
        {
          label: "Integration:",
          value: "Monthly CSV or SFTP",
        },
        {
          label: "Pricing:",
          value: "$5K–$15K/month (flat)",
        },
        {
          label: "Why flat:",
          value: "You keep 100% of interchange savings as direct profit",
        },
        {
          label: "Who:",
          value: "Tyler Technologies, Payit, Paymentus",
        },
      ],
      buttonText: "Contact Platform Team",
    },
  ]

  return (
    <div className="w-full bg-white py-6 md:py-8 lg:py-10 px-4 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-4">Platform Pricing Breakdown</h1>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {platforms.map((platform, index) => (
            <div key={index} className="rounded-lg p-6 md:p-8 bg-white flex flex-col shadow-lg border-2 border-gray-200">
              {/* Platform Title */}
              <h2 className="text-xl md:text-2xl font-bold text-black mb-1">{platform.title}</h2>
              <p className="text-gray-900 text-sm md:text-base mb-6">{platform.subtitle}</p>

              {/* Details */}
              <div className="flex-grow space-y-4 mb-8">
                {platform.details.map((detail, dIdx) => (
                  <div key={dIdx}>
                    <p className="font-semibold text-gray-900 text-sm md:text-base">{detail.label}</p>
                    <p className="text-gray-700 text-sm md:text-base">{detail.value}</p>
                  </div>
                ))}
              </div>

              {/* Button */}
              <button className="w-full py-3 px-4 text-accent border-2 border-accent rounded-md hover:bg-accent/10 cursor-pointer font-bold">
                {platform.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
