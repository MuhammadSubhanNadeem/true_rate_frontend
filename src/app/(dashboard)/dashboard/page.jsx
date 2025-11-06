"use client";

import { ArrowRight } from "lucide-react";

export default function DashboardEntryPage() {
  return (
    <main className="flex-1 overflow-auto bg-gray-100">
      <div className="h-full flex items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-5xl h-fit bg-white border border-border rounded-2xl shadow-lg flex items-center justify-center p-5">
          <div className="max-w-2xl rounded-2xl p-8 md:p-12"> 
            {/* Header */}
            <h1 className="text-center text-3xl md:text-4xl font-bold mb-4 text-black">
              Welcome to TrueRate!
            </h1>
            <p className="text-center text-base md:text-lg text-muted-foreground mb-8">
              Get started by analyzing your payment processing rates and
              discover potential savings.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12 items-center justify-center">
              <button className="common_button_style_to_r max-w-46 w-46 min-w-32 cursor-pointer py-0 h-12">
                Connect Stripe
              </button>
              <button className="max-w-46 w-46 min-w-32 h-12 text-accent font-bold border-2 border-accent rounded-md hover:bg-accent/10 transition-colors duration-150 cursor-pointer">
                Upload CSV
              </button>
            </div>

            {/* How it works section */}
            <div>
              <h2 className="text-xl font-semibold mb-5 text-black">
                How it works
              </h2>
              <div className="space-y-4">
                {[
                  {
                    step: 1,
                    title: "Connect or upload data",
                    description:
                      "Link your payment processor or upload your transaction data",
                  },
                  {
                    step: 2,
                    title: "Get free preview in 60 seconds",
                    description:
                      "Our AI analyzes your rates and identifies optimization opportunities",
                  },
                  {
                    step: 3,
                    title: "Purchase full report (optional)",
                    description:
                      "Access detailed insights and recommendations to reduce costs",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-3 items-center justify-start">
                    <div className="flex-shrink-0">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-accent font-semibold">
                        {item.step}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-gray-700">{item.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
