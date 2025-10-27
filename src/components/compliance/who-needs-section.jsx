import Image from "next/image";

export default function WhoNeedsSection() {
  const mainCards = [
    {
      id: 1,
      icon: "/true_rate_assets/comercial_credit_card.png",
      title: "Commercial Credit Cards",
      description:
        "Business credit cards used for corporate expenses and purchases",
      bgColor: "#dbeafe",
      borderColor: "border-blue-200",
    },
    {
      id: 2,
      icon: "/true_rate_assets/corporate_purchasing_card.png",
      title: "Corporate Purchasing Cards",
      description:
        "Specialized cards for procurement and business-to-business transactions",
      bgColor: "#d1fae5",
      borderColor: "border-green-200",
    },
    {
      id: 3,
      icon: "/true_rate_assets/govt_purchasing_card.png",
      title: "Government Purchasing Cards",
      description:
        "Public sector procurement cards for government agencies and departments",
      bgColor: "#f3e8ff",
      borderColor: "border-purple-200",
    },
  ];

  const industries = [
    { icon: "/true_rate_assets/b2b.png", name: "B2B SaaS" },
    { icon: "/true_rate_assets/wholesale.png", name: "Wholesale" },
    { icon: "/true_rate_assets/services.png", name: "Professional Services" },
    { icon: "/true_rate_assets/healthcare.png", name: "Healthcare (B2B)" },
    { icon: "/true_rate_assets/manufacturing.png", name: "Manufacturing" },
    { icon: "/true_rate_assets/education.png", name: "Education" },
  ];

  return (
    <section className="w-full bg-background py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Who Needs This?
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            You're affected if you process:
          </p>
        </div>

        {/* Main Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {mainCards.map((card) => (
            <div
              key={card.id}
              className={`border rounded-lg p-8 text-center ${card.borderColor}`}
              style={{
                background: `linear-gradient(to bottom left, ${card.bgColor}66, ${card.bgColor})`,
              }}
            >
              <div className="w-full h-fit flex items-center justify-center">
                <Image
                  src={card.icon}
                  alt={card.title}
                  width={60}
                  height={60}
                  className="text-5xl mb-4"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {card.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* Industries Section */}
        <div className="bg-[#f9fafb] px-12 py-8 rounded-2xl">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Common Industries
            </h3>
            <p className="text-gray-600 mb-8">
              These sectors frequently deal with commercial card processing and <br />
              interchange regulations
            </p>
          </div>

          {/* Industries Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-gray-200 p-6 text-center hover:shadow-md transition-shadow"
              >
                <div className="w-full h-fit flex items-center justify-center">
                  <Image
                    src={industry.icon}
                    alt={industry.name}
                    width={35}
                    height={35}
                    className="text-2xl mb-4"
                  />
                </div>
                <p className="text-gray-900 font-medium text-sm">
                  {industry.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
