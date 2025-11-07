import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function CurrentPlanCard() {
  return (
    <Card className="mb-8 border border-gray-200 bg-white p-4 sm:p-6 md:p-8 shadow-none">
      <div className="mb-3 sm:mb-4">
        <h2 className="text-base sm:text-lg md:text-xl font-bold text-black">
          Current Plan
        </h2>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
        <div className="flex-1">
          <div className="mb-3 flex flex-wrap items-center gap-2 sm:gap-3">
            <h3 className="font-bold text-black text-base sm:text-lg md:text-xl text-nowrap">
              Monitoring (Active)
            </h3>
            <Badge className="bg-emerald-100 text-emerald-700 text-xs sm:text-sm px-2 sm:px-3 py-0.5">
              Active
            </Badge>
          </div>
          <p className="text-black text-sm sm:text-base">
            $1,000/mo base + 10% performance fee
          </p>
          <p className="mt-1 text-gray-700 text-xs sm:text-sm">
            Next billing: Nov 1, 2025
          </p>
          <p className="mt-3 text-xs sm:text-sm text-gray-700">
            Performance fee capped at $5,000/month.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 sm:mt-0 w-full sm:w-auto">
          <Button
            variant="outline"
            className="text-gray-700 rounded-md border border-gray-300 cursor-pointer px-5 py-3 sm:px-6 sm:py-4 hover:bg-gray-200 w-full sm:w-auto"
          >
            Change Plan
          </Button>
          <Button
            variant="outline"
            className="text-red-500 border border-red-500 rounded-md cursor-pointer px-5 py-3 sm:px-6 sm:py-4 hover:bg-red-200/50 w-full sm:w-auto"
          >
            Cancel Monitoring
          </Button>
        </div>
      </div>
    </Card>
  )
}
