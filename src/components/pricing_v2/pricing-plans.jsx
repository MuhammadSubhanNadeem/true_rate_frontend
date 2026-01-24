"use client";
import React from "react";
import { useRouter } from "next/navigation";

export default function PricingPlans() {
  const router = useRouter();
  const CheckIcon = () => (
    <svg
      className="w-5 h-5 text-green-500 shrink-0"
      fill="currentColor"
      viewBox="0 0 16 16"
    >
      <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
    </svg>
  );

  const plans = [
    {
      title: "Free Preview",
      subtitle: "(No Credit Card)",
      description:
        "See if optimization opportunities exist before you buy anything.",
      sections: [
        {
          heading: "What You'll Get",
          items: [
            "Optimization Score (0–100)",
            "Issue Count",
            "Estimated Impact (% or $ range)",
            "Top 3 Issue Categories",
          ],
        },
        {
          heading: "Delivery Time",
          items: ["Stripe: 60 seconds", "CSV Upload: within 4 hours"],
        },
      ],
      buttonText: "Run Free Preview",
      buttonColor: "bg-orange-500 hover:bg-orange-600 text-white",
    },
    {
      title: "Full Report",
      subtitle: "(One-Time Purchase)",
      description:
        "Unlock your complete diagnostic and detailed cost breakdown.",
      sections: [
        {
          heading: "",
          items: [
            "Transaction-level breakdown",
            "Field-level analysis",
            "Cost per issue and severity ranking",
            "Exportable CSV + PDF",
            "Recommendations for remediation",
            "Refund guarantee if score ≥95",
          ],
        },
        {
          heading: "Annual Volume",
          table: [
            { volume: "< $10M", price: "$500" },
            { volume: "$10M–$50M", price: "$1,500" },
            { volume: "$50M–$200M", price: "$2,500" },
            { volume: "$200M+", price: "Custom" },
          ],
          note: "Available after completing your free preview",
        },
      ],
    },
    {
      title: "Add Monthly Monitoring",
      subtitle: "(Optional)",
      description:
        "After purchasing your Full Report, activate ongoing analytics.",
      sections: [
        {
          heading: "Monitoring Includes:",
          items: [
            "Track progress as fixes take effect",
            "CEDP compliance tracking (for B2B)",
            "Email/Slack alerts",
            "Dashboard with historical trends",
          ],
        },
        {
          heading: "",
          card: [
            "Fair & aligned: Base covers analysis costs. We only earn more when you save more.",
            "Predictable: Never pay more than the monthly cap.",
            "Flexible: Cancel anytime.",
          ],
        },
        {
          heading: "",
          table: [
            { volume: "< $10M", base: "$500/mo", perf: "10%", cap: "$3K" },
            { volume: "$10M–$50M", base: "$1K/mo", perf: "10%", cap: "$5K" },
            { volume: "$50M–$200M", base: "$1.5K/mo", perf: "10%", cap: "$7K" },
          ],
          note: "Available after purchasing your Full Report",
        },
      ],
    },
  ];

  return (
    <section className="w-full bg-white py-10 px-4 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 md:p-8 flex flex-col hover:shadow-lg transition"
            >
              {/* Header */}
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-1 text-center content-center">
                {plan.title}
              </h2>
              <p className="text-gray-700 text-sm md:text-base mb-3 text-center content-center">
                {plan.subtitle}
              </p>
              <p className="text-gray-700 text-sm md:text-base mb-6">
                {plan.description}
              </p>

              {/* Sections */}
              <div className="flex-grow space-y-6 mb-8">
                {plan.sections.map((section, sIdx) => (
                  <div key={sIdx}>
                    {section.heading && (
                      <h3 className="font-bold text-gray-900 text-sm md:text-base mb-3">
                        {section.heading}
                      </h3>
                    )}

                    {/* Table */}
                    {section.table ? (
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm border-collapse border border-gray-200 rounded-md">
                          <thead>
                            <tr className="bg-gray-50 border-b border-gray-200">
                              {Object.keys(section.table[0]).map(
                                (col, cIdx) => (
                                  <th
                                    key={cIdx}
                                    className="text-left py-2 px-3 font-semibold text-gray-900 capitalize"
                                  >
                                    {col}
                                  </th>
                                )
                              )}
                            </tr>
                          </thead>
                          <tbody>
                            {section.table.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className="border-b border-gray-200 hover:bg-gray-50"
                              >
                                {Object.values(row).map((val, vIdx) => (
                                  <td
                                    key={vIdx}
                                    className="py-2 px-3 text-gray-700"
                                  >
                                    {val}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : section.card ? (
                      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-3 text-gray-800 text-sm">
                        {section.card.map((line, iIdx) => {
                          const [bold, ...rest] = line.split(":");
                          return (
                            <p key={iIdx}>
                              <span className="font-semibold">{bold}:</span>
                              {rest.join(":")}
                            </p>
                          );
                        })}
                      </div>
                    ) : (
                      <ul className="space-y-2">
                        {section.items.map((item, iIdx) => (
                          <li
                            key={iIdx}
                            className="flex items-start gap-3 text-gray-700 text-sm"
                          >
                            <CheckIcon />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {section.note && (
                      <p className="text-gray-600 text-xs md:text-sm mt-2 italic">
                        {section.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Button */}
              {plan.buttonText && (
                <button
                  onClick={() => {
                    if (plan.buttonText === "Run Free Preview") {
                      router.push("/signin");
                    } else if (plan.buttonText === "Contact Platform Team") {
                      router.push("/contact");
                    }
                  }}
                  className="common_button_style_to_r w-full cursor-pointer"
                >
                  {plan.buttonText}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
