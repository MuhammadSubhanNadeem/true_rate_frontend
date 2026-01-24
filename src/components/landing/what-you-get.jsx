import Image from "next/image";
import Link from "next/link";

export default function WhatYouGet() {
  const features = [
    {
      icon: "/true_rate_assets/analysis.png",
      title: "Analysis",
      description: "Comprehensive transaction review",
    },
    {
      icon: "/true_rate_assets/tracking.png",
      title: "Tracking",
      description: "Month-over-month comparisons",
    },
    {
      icon: "/true_rate_assets/visualization.png",
      title: "Visualization",
      description: "Clear charts and dashboards",
    },
    {
      icon: "/true_rate_assets/warning.png",
      title: "Alerts & Exports",
      description: "Actionable insights and data",
    },
  ];

  return (
    <section className="py-16 md:py-24 px-3 sm:px-5 lg:px-7 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-gray-900 mb-12">
          What You'll See Each Month
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 md:p-8 bg-foreground rounded-xl border border-accent/30 hover:border-accent/60 transition"
            >
              <div className="w-[25px] h-[25px]">
                <Image
                  width={25}
                  height={25}
                  src={feature.icon}
                  className="w-full h-full object-cover"
                  alt={feature.title}
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
        <div className="flex justify-center">
          <Link href="/signin" className="common_button_style_to_b px-9">
            Start Free Trial
          </Link>
        </div>
      </div>
    </section>
  );
}
