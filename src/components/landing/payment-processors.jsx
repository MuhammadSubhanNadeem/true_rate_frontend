import Image from "next/image";

export default function PaymentProcessors() {
  const processors = [
    { name: "Worldpay", image: "/true_rate_assets/world_pay.png" },
    { name: "Fiserv", image: "/true_rate_assets/fiserv.png" },
    { name: "Global Payments", image: "/true_rate_assets/global_payment.png" },
    { name: "Chase", image: "/true_rate_assets/chase.png" },
  ];

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-gray-900 mb-12">
          Works With Any Payment Processor
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {processors.map((processor) => (
            <div
              key={processor.name}
              className="flex flex-col items-center justify-center p-6 md:p-8 bg-white rounded-xl shadow-md shadow-accent/30 hover:border-orange-400 transition gap-5"
            >
              <div className="w-[120px] h-[120px]">
                <Image
                  src={processor.image}
                  width={120}
                  height={120}
                  alt="Interchange Optimization Engine"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-gray-900 font-semibold text-sm md:text-base text-center">
                {processor.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
