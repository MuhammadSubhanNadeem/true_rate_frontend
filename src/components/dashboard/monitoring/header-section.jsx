import { Settings } from "lucide-react"
import Image from "next/image"

export default function HeaderSection() {
  return (
    <div className="flex flex-row items-center justify-between mb-8 gap-4 mt-10 md:mt-0">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-black">Monitoring Dashboard</h1>
        <p className="text-gray-700 text-sm mt-1">Track your active optimization performance and savings.</p>
      </div>
      <Image src="/dashboard/monitoring/setting.svg" width={20} height={20} alt="Settings" className="cursor-pointer hover:scale-110 transition-all duration-150" />
    </div>
  )
}
