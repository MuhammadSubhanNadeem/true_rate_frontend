export default function DataSecurity() {
  return (
    <div className="w-full">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-2 text-black">
        Data Security
      </h2>
      <p className="text-center text-gray-600 text-sm md:text-base mb-6">
        Trueflow analyzes{" "}
        <b className="text-gray-800">transaction metadata only—</b> never full
        card data.
      </p>

      {/* Security Table */}
      <div className="overflow-hidden mb-6">
        <div className="bg-white rounded-lg shadow">
          <table className="w-full border-collapse border-2">
            <thead>
              <tr className="text-gray-900">
                <th className="text-left font-bold text-base md:text-lg pl-4 md:pl-6 py-2 md:py-4 border-none">
                  We See
                </th>
                <th className="text-left font-bold text-base md:text-lg pl-4 md:pl-6 py-2 md:py-4 border-none">
                  We See
                </th>
              </tr>
            </thead>
            <tbody className="text-sm md:text-base text-gray-700">
              <tr className="border-t-2">
                <td className="pl-4 md:pl-6 py-2 md:py-4 border-none">Amounts, timestamps</td>
                <td className="pl-4 md:pl-6 py-2 md:py-4 border-none">Card numbers</td>
              </tr>
              <tr className="border-t-2">
                <td className="pl-4 md:pl-6 py-2 md:py-4 border-none">AVS results</td>
                <td className="pl-4 md:pl-6 py-2 md:py-4 border-none">CVV codes</td>
              </tr>
              <tr className="border-t-2">
                <td className="pl-4 md:pl-6 py-2 md:py-4 border-none">Capture timing</td>
                <td className="pl-4 md:pl-6 py-2 md:py-4 border-none">Cardholder names</td>
              </tr>
              <tr className="border-t-2">
                <td className="pl-4 md:pl-6 py-2 md:py-4 border-none">Interchange categories</td>
                <td className="pl-4 md:pl-6 py-2 md:py-4 border-none">Billing info</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Learn More Link */}
      <p className="text-blue-600 text-sm md:text-base mb-6 cursor-pointer hover:underline">
        Learn More About Security
      </p>

      {/* Important Note */}
      <div className="bg-blue-50 p-4 md:p-6 rounded">
        <h3 className="font-bold text-base md:text-lg mb-2 text-gray-900">Important:</h3>
        <p className="text-sm md:text-base text-gray-700 border-l-4 border-blue-500 pl-5 rounded">
          Trueflow is an analytics platform, not a consulting service. We show
          you what's wrong and how much it costs. Implementation is your
          responsibility — with your processor, your dev team, or a consultant
          of your choice.
        </p>
      </div>
    </div>
  );
}
