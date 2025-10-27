export default function PlatformPricingBreakdown() {
  const platforms = [
    {
      title: "GovTech Platforms (PayFacs)",
      who: "Tyler Technologies, PayIt, Paymentus",
      pricing: "$5K–$15K/month (flat)",
      why: "You keep 100% of interchange savings as direct profit.",
      integration: "Monthly CSV or SFTP",
      trial: "Free sample analysis",
      button: "Contact Platform Team",
    },
    {
      title: "MoR Platforms (Merchant of Record)",
      who: "Paddle, FastSpring, Gumroad, Kajabi",
      pricing: "$2,500–$5,000/month base + optional 10% of verified savings",
      cap: "Cap: $10K/month",
      integration: "Stripe API or monthly CSV",
      trial: "Free sample analysis",
      button: "Request Demo",
    },
    {
      title: "Distribution Platforms (Pass-Through / Referral)",
      who: "Shopify, Toast, Lightspeed, BigCommerce",
      pricing: "Revenue-share model",
      optionA: "Platform earns 20–30% of merchant fees",
      optionB:
        "Platform pays wholesale ($2K–$5K/month for 100 merchants) and resells at their own price",
      integration: "Referral links, API, or native app integration",
      button: "Discuss Partnership",
    },
  ];

  return (
    <section className="w-full py-16 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-black">
          Platform Pricing Breakdown
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {platforms.map((platform, idx) => (
            <div
              key={idx}
              className="border border-gray-300 rounded-lg p-6 bg-white shadow-md flex flex-col justify-between"
            >
              {/* Top content section */}
              <div className="flex-1 flex flex-col justify-start">
                <h3 className="h-12 text-lg font-bold mb-4 text-black text-center md:text-left">
                  {platform.title}
                </h3>

                <div className="space-y-2 text-sm mb-2">
                  <div>
                    <span className="font-bold text-gray-800">Who:</span>
                    <p className="text-gray-700">{platform.who}</p>
                  </div>

                  <div>
                    <span className="font-bold text-gray-800">Pricing:</span>
                    <p className="text-gray-700">{platform.pricing}</p>
                  </div>
                  {platform.cap && (
                    <div>
                      <span className="font-bold text-gray-800">Cap:</span>
                      <p className="text-gray-700">{platform.cap}</p>
                    </div>
                  )}

                  {platform.why && (
                    <div>
                      <span className="font-bold text-gray-800">Why flat:</span>
                      <p className="text-gray-700">{platform.why}</p>
                    </div>
                  )}

                  {platform.optionA && (
                    <div>
                      <span className="font-bold text-gray-800">
                        Option A (Referral):
                      </span>
                      <span className="text-gray-700">{platform.optionA}</span>
                    </div>
                  )}

                  {platform.optionB && (
                    <div>
                      <span className="font-bold text-gray-800">
                        Option B (White Label):
                      </span>
                      <span className="text-gray-700">{platform.optionB}</span>
                    </div>
                  )}

                  <div>
                    <span className="font-bold text-gray-800">
                      Integration:
                    </span>
                    <p className="text-gray-700">{platform.integration}</p>
                  </div>
                </div>

                {platform.trial && (
                  <div className="mb-6">
                    <span className="font-bold text-gray-800">Trial:</span>
                    <p className="text-gray-700">{platform.trial}</p>
                  </div>
                )}
              </div>

              {/* Button fixed to bottom of box */}
              <div className="w-full flex items-center justify-center mt-auto">
                <button className="common_button_style_to_r cursor-pointer w-52">
                  {platform.button}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
