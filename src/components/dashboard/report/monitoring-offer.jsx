import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function MonitoringOffer() {
  return (
    <Card className="bg-blue-50 border border-blue-200 p-4 md:p-6 gap-2.5">
      <h3 className="text-base md:text-lg font-bold text-black">Monitoring Offer</h3>

      <p className="text-sm md:text-md text-accent font-normal">
        Start Monitoring: 14-day free trial • Save automatically every month.
      </p>

      <div className="space-y-2 text-xs md:text-sm mb-2">
        <div className="flex justify-between">
          <span className="text-gray-700">Trial Days:</span>
          <span className="text-black font-semibold">14</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-700">Base Price (Monthly):</span>
          <span className="text-black font-semibold">$1,000</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-700">Performance Fee:</span>
          <span className="text-black font-semibold">10%</span>
        </div>
      </div>

      <Button className="w-full bg-accent hover:bg-accent/90 cursor-pointer text-white font-semibold rounded-md py-6">Activate Monitoring</Button>
    </Card>
  )
}
