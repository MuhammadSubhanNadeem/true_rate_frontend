import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="flex flex-col gap-10">
            <h1 className="text-6xl md:text-5xl font-bold text-gray-900 leading-tight">
              Prove Your Savings. Prove Your{" "}
              <span className="text-accent">Compliance</span>. Every Month.
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              TrueRate tracks your Commercial Enhanced Data Program (CEDP)
              compliance every month, showing which transactions fall validation
              and how much it's costing you.
            </p>
            <Link
              href="/signin"
              className="common_button_style_to_b px-12 w-fit cursor-pointer"
            >
              Run CEDP Check
            </Link>
          </div>

          {/* Right Illustration */}
          <div className="flex justify-center items-center">
            <Image
              src="/true_rate_assets/compliance.svg"
              width={500}
              height={500}
              alt="Compliance"
              className="w-full max-w-lg h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
