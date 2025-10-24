import Image from "next/image";

export default function MissingLayer() {
  return (
    <section className="py-16 md:py-24 px-3 sm:px-5 lg:px-7 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          The Missing Layer
        </h2>
        <p className="text-center text-gray-600 mb-12 text-base md:text-lg max-w-3xl mx-auto">
          Your processor routes transactions. TrueRate ensures you submit data
          that qualifies for best rates—especially CEDP compliance.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mb-12 bg-[#f9fafb] py-8 rounded-md">
          {/* Checkout */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
              <span className="text-3xl">
                <Image
                  width={100}
                  height={100}
                  src="/true_rate_assets/checkout.png"
                  className="w-6 h-6"
                  alt="Checkout"
                />
              </span>
            </div>
            <p className="font-semibold text-gray-900 text-center">Checkout</p>
            <p className="text-gray-600 text-sm text-center">
              Customer Payment
            </p>
          </div>

          {/* Arrow */}
          <div className="text-2xl text-blue-600 hidden md:block">
            <svg
              fill="currentColor"
              className="w-9.5 h-9.5"
              viewBox="0 0 16 16"
            >
              <path
                fill-rule="evenodd"
                d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8"
              />
            </svg>
          </div>
          <div className="text-2xl text-blue-600 md:hidden">
            <svg
              fill="currentColor"
              className="w-9.5 h-9.5"
              viewBox="0 0 16 16"
            >
              <path
                fillRule="evenodd"
                d="M8 4a.5.5 0 0 1 .5.5v5.793l2.146-2.147a.5.5 0 0 1 .708.708l-3 3a.5.5 0 0 1-.708 0l-3-3a.5.5 0 1 1 .708-.708L7.5 10.293V4.5A.5.5 0 0 1 8 4"
              />
            </svg>
          </div>

          {/* TrueRate Analysis */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-accent/15 rounded-lg flex items-center justify-center mb-2">
              <span className="text-3xl">
                <Image
                  width={100}
                  height={100}
                  src="/true_rate_assets/brain.png"
                  className="w-6 h-6"
                  alt="Checkout"
                />
              </span>
            </div>
            <p className="font-semibold text-accent text-center">
              TrueRate Analysis
            </p>
            <p className="text-gray-600 text-sm text-center">
              Intelligent Routing
            </p>
          </div>

          {/* Arrow */}
          <div className="text-2xl text-blue-600 hidden md:block">
            <svg
              fill="currentColor"
              className="w-9.5 h-9.5"
              viewBox="0 0 16 16"
            >
              <path
                fill-rule="evenodd"
                d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8"
              />
            </svg>
          </div>
          <div className="text-2xl text-blue-600 md:hidden">
            <svg
              fill="currentColor"
              className="w-9.5 h-9.5"
              viewBox="0 0 16 16"
            >
              <path
                fillRule="evenodd"
                d="M8 4a.5.5 0 0 1 .5.5v5.793l2.146-2.147a.5.5 0 0 1 .708.708l-3 3a.5.5 0 0 1-.708 0l-3-3a.5.5 0 1 1 .708-.708L7.5 10.293V4.5A.5.5 0 0 1 8 4"
              />
            </svg>
          </div>

          {/* Processor */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-purple-100 rounded-lg flex items-center justify-center mb-2">
              <span className="text-3xl">
                <Image
                  width={100}
                  height={100}
                  src="/true_rate_assets/processor.png"
                  className="w-6 h-6"
                  alt="Checkout"
                />
              </span>
            </div>
            <p className="font-semibold text-gray-900 text-center">Processor</p>
            <p className="text-gray-600 text-sm text-center">
              Stripe/Adyen/Braintree
            </p>
          </div>

          {/* Arrow */}
          <div className="text-2xl text-blue-600 hidden md:block">
            <svg
              fill="currentColor"
              className="w-9.5 h-9.5"
              viewBox="0 0 16 16"
            >
              <path
                fill-rule="evenodd"
                d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8"
              />
            </svg>
          </div>
          <div className="text-2xl text-blue-600 md:hidden">
            <svg
              fill="currentColor"
              className="w-9.5 h-9.5"
              viewBox="0 0 16 16"
            >
              <path
                fillRule="evenodd"
                d="M8 4a.5.5 0 0 1 .5.5v5.793l2.146-2.147a.5.5 0 0 1 .708.708l-3 3a.5.5 0 0 1-.708 0l-3-3a.5.5 0 1 1 .708-.708L7.5 10.293V4.5A.5.5 0 0 1 8 4"
              />
            </svg>
          </div>

          {/* Networks */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-green-100 rounded-lg flex items-center justify-center mb-2">
              <Image
                width={100}
                height={100}
                src="/true_rate_assets/networks.png"
                className="w-6 h-6"
                alt="Checkout"
              />
            </div>
            <p className="font-semibold text-gray-900 text-center">Networks</p>
            <p className="text-gray-600 text-sm text-center">Visa/Mastercard</p>
          </div>
        </div>
      </div>
    </section>
  );
}
