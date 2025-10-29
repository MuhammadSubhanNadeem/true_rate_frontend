"use client";
import { useRouter } from "next/navigation";
export default function HeroSection() {
  const router = useRouter();
  return (
    <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-4">
          From single merchants to complex payment platforms, TrueRate starts with a free preview and scales into
          advanced analytics.
        </h1>
        <p className="text-base sm:text-lg text-gray-600 mb-8">
          Every customer begins with a free diagnostic preview, then chooses whether to purchase a Full Report
          (one-time) or add Monthly Monitoring for ongoing optimization.
        </p>
        <button onClick={() => router.push("/scan")} className="common_button_style_to_r px-8 cursor-pointer">
          Run Free Preview
        </button>
      </div>
    </section>
  )
}
