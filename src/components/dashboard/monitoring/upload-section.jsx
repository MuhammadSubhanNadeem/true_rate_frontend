export default function UploadSection() {
  return (
    <div className="border border-gray-200 rounded-lg p-6 bg-white">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-black">Next Upload</h3>
          <p className="text-black font-semibold mt-2">Due: Nov 1, 2025</p>
          <p className="text-gray-700 text-sm">Required for next savings update.</p>
        </div>
        <button className="px-6 py-3 bg-accent text-white font-semibold rounded-md cursor-pointer hover:bg-accent/90 transition-colors whitespace-nowrap">
          Upload October Data
        </button>
      </div>
    </div>
  )
}
