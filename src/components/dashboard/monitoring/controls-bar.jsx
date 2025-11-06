import { ChevronDown } from "lucide-react"

export default function ControlsBar({ selectedMonth, setSelectedMonth }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
      <div className="flex items-center gap-2">
        <button className="px-4 py-2 border border-gray-300 bg-white cursor-pointer rounded-md text-black text-sm font-medium flex items-center gap-2 hover:bg-gray-50">
          {selectedMonth}
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        <button className="cursor-pointer px-4 py-2 border border-gray-300 rounded-md text-gray-700 text-sm font-medium hover:bg-gray-50">
          CSV
        </button>
        <button className="cursor-pointer px-4 py-2 border border-gray-300 rounded-md text-gray-700 text-sm font-medium hover:bg-gray-50">
          PDF
        </button>
        <button className="cursor-pointer px-4 py-2 border border-gray-300 rounded-md text-gray-700 text-sm font-medium hover:bg-gray-50">
          Settings
        </button>
      </div>
    </div>
  )
}
