import Image from "next/image";
import Link from "next/link";
export default function HeroSection() {
  return (
    <section className="py-12 md:py-20 px-3 sm:px-5 lg:px-7 bg-white">
      <div className="max-w-7xl mx-auto h-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-9 h-full">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Your Interchange <span className="text-accent">Optimization</span>{" "}
              Engine
            </h1>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              See exactly where your interchange fees are higher than they
              should be.
            </p>
            <div className="space-y-3">
              <p className="text-gray-700 font-semibold text-sm">
                For Stripe users:{" "}
                <span className="font-normal text-gray-600">
                  Connect once — automatic monthly analysis
                </span>
              </p>
              <p className="text-gray-700 font-semibold text-sm">
                For other processors:{" "}
                <span className="font-normal text-gray-600">
                  Upload a monthly CSV — get analysis within 24 hours
                </span>
              </p>
            </div>
            <Link
              href="/signin"
              className="common_button_style_to_b px-14 mt-5 inline-block"
            >
              Start Free Trial
            </Link>
          </div>

          {/* Right Illustration */}
          <div className="flex justify-center items-center">
            <Image
              src="/true_rate_assets/landing_page_illustration.png"
              width={500}
              height={400}
              alt="Interchange Optimization Engine"
              className="w-full max-w-lg h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
