"use client";

import { useRouter } from "next/navigation";

export default function AllPlansInclude() {
  const router = useRouter();
  const features = [
    "Optimization reports",
    "Dashboard & trend analytics",
    "Alerts for new issues",
    "CEDP tracking",
    "PDF/CSV exports",
    "Secure data handling",
  ];

  return (
    <section className="w-full py-16 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-black">
          All Plans Include
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="border p-6 bg-white text-center border-gray-200 rounded-lg shadow-lg"
            >
              <p className="font-medium text-gray-800">{feature}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center mb-12">
          <button
            onClick={() => router.push("/")}
            className="common_button_style_to_b px-12 cursor-pointer"
          >
            See How It Works
          </button>
        </div>

        <div className="pt-8">
          <p className="text-center text-gray-700 text-sm">
            <span className="font-bold">Important:</span> TrueRate is an
            analytics platform, not a consulting service.
            <br />
            We identify optimization opportunities and show you the data.
            <br />
            Implementation is your responsibility — with your processor, your
            dev team, or a consultant of your choice.
          </p>
        </div>
      </div>
    </section>
  );
}
