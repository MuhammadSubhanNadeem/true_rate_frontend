import Image from "next/image";

export default function FeaturesSection() {
  const features = [
    {
      id: 1,
      icon: "/true_rate_assets/baseline.svg",
      title: "Baseline vs Optimized Comparison",
      description:
        "What you would have paid without TrueRate vs what you actually paid.",
      iconBg: "bg-blue-100",
      iconWidth: 22,
      iconHeight: 22,
    },
    {
      id: 2,
      icon: "/true_rate_assets/documentation.svg",
      title: "Verified Savings Documentation",
      description:
        "Transparent calculation showing exactly how much you saved, broken down by category.",
      iconBg: "bg-green-100",
      iconWidth: 15,
      iconHeight: 15,
    },
    {
      id: 3,
      icon: "/true_rate_assets/tracking.svg",
      title: "CEDP Compliance Tracking",
      description:
        "Monthly CEDP verification score with 30-day trend analysis for B2B merchants.",
      iconBg: "bg-purple-100",
      iconWidth: 18,
      iconHeight: 18,
    },
    {
      id: 4,
      icon: "/true_rate_assets/audit.svg",
      title: "Compliance Audit",
      description:
        "Status of every transaction against card network requirements.",
      iconBg: "bg-red-100",
      iconWidth: 15,
      iconHeight: 15,
    },
    {
      id: 5,
      icon: "/true_rate_assets/risk.svg",
      title: "Risk Flagging",
      description: "New compliance gaps caught before they cost money.",
      iconBg: "bg-orange-100",
      iconWidth: 18,
      iconHeight: 18,
    },
    {
      id: 6,
      icon: "/true_rate_assets/export.svg",
      title: "Export Options",
      description:
        "PDF and CSV downloads for financial reviews, board presentations, regulatory compliance.",
      iconBg: "bg-purple-100",
      iconWidth: 18,
      iconHeight: 18,
    },
  ];

  return (
    <section className="w-full bg-foreground py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Monthly Verified Savings Reports Include
          </h2>
          <p className="text-gray-600 text-lg">
            Comprehensive documentation for financial review and compliance
            tracking
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className={`bg-white rounded-lg p-8 border border-gray-200 shadow-sm`}
            >
              <div
                className={`${feature.iconBg} w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-2xl`}
              >
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  width={feature.iconWidth}
                  height={feature.iconHeight}
                  // className={`w-[${feature.iconWidth}px] h-[${feature.iconHeight}]`}
                />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
