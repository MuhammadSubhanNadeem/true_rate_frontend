"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";
export default function GetStarted() {
  const router = useRouter();
  return (
    <section className="relative w-full bg-[#994611] py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background pattern */}
      <Image
        src="/true_rate_assets/Assets/left_cards.png"
        width={650}
        height={650}
        alt="Compliance"
        className="absolute w-[350px] h-[350px] lg:w-[500px] lg:h-[500px] xl:w-[650px] xl:h-[650px] left-0 top-2/4 -translate-x-[39%] -translate-y-[48%]"
      />
      <Image
        src="/true_rate_assets/Assets/right_cards.png"
        width={650}
        height={650}
        alt="Compliance"
        className="absolute  w-[350px] h-[350px] lg:w-[500px] lg:h-[500px] xl:w-[650px] xl:h-[650px] right-0 top-2/4 translate-x-[39%] -translate-y-[48%]"
      />
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2">
            Get Started
          </h2>
          <p className="text-lg text-orange-100">Choose your path:</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6">
              <Image
                src="/true_rate_assets/Assets/stripe.svg"
                width={70}
                height={70}
                alt="Compliance"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">
              Stripe Merchant
            </h3>
            <button onClick={() => router.push("/scan")} className="common_button_style_to_r px-6 cursor-pointer">
              Run Free Preview
            </button>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6">
              <Image
                src="/true_rate_assets/Assets/enterprise.svg"
                width={60}
                height={60}
                alt="Compliance"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">
              Enterprise / GovTech / MoR
            </h3>
            <button className="common_button_style_to_r px-6 cursor-pointer">
              Request Demo
            </button>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6">
              <Image
                src="/true_rate_assets/Assets/distribution.svg"
                width={60}
                height={60}
                alt="Compliance"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">Distribution</h3>
            <button className="common_button_style_to_r px-6 cursor-pointer">
              Partner With Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
