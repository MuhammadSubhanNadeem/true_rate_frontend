import Image from "next/image";

export function HeaderSection() {
  return (
    <div className="flex items-center justify-between mb-8 sm:mb-10 mt-10 md:mt-0">
      <div className="flex-grow">
        <h1 className="text-3xl sm:text-4xl font-bold text-black mb-2">Upload New Scan</h1>
        <p className="text-gray-700 text-sm sm:text-base">Choose your upload method to analyze your payment data.</p>
      </div>
      <button className="ml-4 text-gray-500 hover:text-gray-700 transition-colors duration-200 cursor-pointer">
        <Image src="/dashboard/upload/question.svg" width={18} height={18} alt="Upload Icon" />
      </button>
    </div>
  )
}
