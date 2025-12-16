import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function MonitoringOffer({ data }) {
  const { available, trial_days, base_price_monthly, performance_fee_pct } = data || {};
  return (
    <Card className="bg-blue-50 border border-blue-200 p-4 md:p-6 gap-2.5">
      <h3 className="text-base md:text-lg font-bold text-black">Monitoring Offer</h3>
      {available ? (

        <p className="text-sm md:text-md text-accent font-normal">
          Start Monitoring: {trial_days || "0"}-day free trial • Save automatically every month.
        </p>
      ) : null}

      <div className="space-y-2 text-xs md:text-sm mb-2">
        <div className="flex justify-between">
          <span className="text-gray-700">Trial Days:</span>
          <span className="text-black font-semibold">{trial_days || "--"}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-700">Base Price (Monthly):</span>
          <span className="text-black font-semibold">{base_price_monthly || "--"}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-700">Performance Fee:</span>
          <span className="text-black font-semibold">{Math.floor(performance_fee_pct) || "--"}%</span>
        </div>
      </div>

      <Button disabled={!available} className="w-full bg-accent hover:bg-accent/90 cursor-pointer text-white font-semibold rounded-md py-6">Activate Monitoring</Button>
    </Card>
  )
}
