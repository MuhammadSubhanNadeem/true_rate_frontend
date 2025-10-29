"use client";
import { useRouter } from "next/navigation";
export default function FreePreviewSection() {
  const router = useRouter();
  return (
    <section className="w-full py-16 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-black">
          Free Preview → Full Report → Optional Monitoring
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Start free, unlock your full analysis once you see value, and add
          monitoring only if you want ongoing optimization.
        </p>

        <div className="bg-white border border-gray-200 rounded-lg p-8 md:p-12 shadow-md">
          <h3 className="text-2xl font-bold mb-2 text-center text-black">
            Free Preview (No Credit Card)
          </h3>
          <p className="text-center text-gray-600 mb-8">
            See if optimization opportunities exist before you buy anything.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4 text-black">Includes</h4>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-600 gap-1">
                  <svg className="w-5 h-5 fill-gray-600" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <span>Optimization Score (0–100)</span>
                </li>
                <li className="flex items-center text-gray-600 gap-1">
                  <svg className="w-5 h-5 fill-gray-600" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <span>Issue Count</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-black">Includes</h4>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-600 gap-1">
                  <svg className="w-5 h-5 fill-gray-600" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <span>Estimated Impact (% or $ range)</span>
                </li>
                <li className="flex items-center text-gray-600 gap-1">
                  <svg className="w-5 h-5 fill-gray-600" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0" />
                  </svg>
                  <span>Top 3 Issue Categories</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-black">Delivery time</h4>
              <ul className="space-y-2 text-gray-600">
                <li>Stripe: 60 seconds</li>
                <li>CSV Upload: within 4 hours</li>
              </ul>
            </div>
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => router.push("/scan")}
              className="common_button_style_to_r px-12 cursor-pointer"
            >
              Run Free Preview
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
