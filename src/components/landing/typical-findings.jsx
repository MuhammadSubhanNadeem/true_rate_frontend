export default function TypicalFindings() {
  const leftFindings = [
    "Missing Level 2/3 data on B2B and commercial card transactions",
    "Late capture timing (>24 hours)",
    "Incomplete AVS or tax fields",
  ]

  const rightFindings = [
    "CEDP compliance gaps (B2B Visa requirement)",
    "We typically find 3-7 recurring issues worth 15-30% of your total interchange cost.",
  ]

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-gray-900 mb-4">Typical Findings</h2>
        <p className="text-center text-gray-600 mb-12 text-base md:text-lg">Common patterns we identify:</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div className="space-y-4">
            {leftFindings.map((finding, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="flex-shrink-0 w-3 h-3 rounded-full bg-orange-600 mt-2"></div>
                <p className="text-gray-700 text-base">{finding}</p>
              </div>
            ))}
          </div>
          <div className="space-y-4">
            {rightFindings.map((finding, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="flex-shrink-0 w-3 h-3 rounded-full bg-orange-600 mt-2"></div>
                <p className="text-gray-700 text-base">{finding}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
