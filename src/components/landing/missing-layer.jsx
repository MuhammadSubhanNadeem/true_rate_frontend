export default function MissingLayer() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-blue-50 border-t-4 border-blue-500 border-b-4 border-blue-500">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-gray-900 mb-4">The Missing Layer</h2>
        <p className="text-center text-gray-600 mb-12 text-base md:text-lg max-w-3xl mx-auto">
          Your processor routes transactions. TrueRate ensures you submit data that qualifies for best rates—especially
          CEDP compliance.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mb-12">
          {/* Checkout */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
              <span className="text-3xl">🛒</span>
            </div>
            <p className="font-semibold text-gray-900 text-center">Checkout</p>
            <p className="text-gray-600 text-sm text-center">Customer Payment</p>
          </div>

          {/* Arrow */}
          <div className="text-2xl text-blue-500 hidden md:block">→</div>
          <div className="text-2xl text-blue-500 md:hidden">↓</div>

          {/* TrueRate Analysis */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-orange-100 rounded-lg flex items-center justify-center mb-2">
              <span className="text-3xl">🧠</span>
            </div>
            <p className="font-semibold text-orange-600 text-center">TrueRate Analysis</p>
            <p className="text-gray-600 text-sm text-center">Intelligent Routing</p>
          </div>

          {/* Arrow */}
          <div className="text-2xl text-blue-500 hidden md:block">→</div>
          <div className="text-2xl text-blue-500 md:hidden">↓</div>

          {/* Processor */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-purple-100 rounded-lg flex items-center justify-center mb-2">
              <span className="text-3xl">⚙️</span>
            </div>
            <p className="font-semibold text-gray-900 text-center">Processor</p>
            <p className="text-gray-600 text-sm text-center">Stripe/Adyen/Braintree</p>
          </div>

          {/* Arrow */}
          <div className="text-2xl text-blue-500 hidden md:block">→</div>
          <div className="text-2xl text-blue-500 md:hidden">↓</div>

          {/* Networks */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-green-100 rounded-lg flex items-center justify-center mb-2">
              <span className="text-3xl">🌐</span>
            </div>
            <p className="font-semibold text-gray-900 text-center">Networks</p>
            <p className="text-gray-600 text-sm text-center">Visa/Mastercard</p>
          </div>
        </div>
      </div>
    </section>
  )
}
