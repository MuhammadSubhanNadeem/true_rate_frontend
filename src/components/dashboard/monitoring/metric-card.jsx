import { ArrowDown, ArrowUp} from "lucide-react";
export default function MetricCard({ label, value, badge, isLoss }) {
  return (
    <div className="border border-gray-200 rounded-lg p-6 bg-white">
      <div className="flex items-baseline gap-1">
        <p className="text-3xl font-bold text-black">{value}</p>
        {badge && (
          <span
            className={`${
              isLoss ? "text-red-600" : "text-green-600"
            } text-sm font-bold mb-auto flex items-center gap-0`}
          >
            {isLoss ? <ArrowDown className="w-4.5 h-4.5"/> : <ArrowUp className="w-4.5 h-4.5"/>}
            {badge}
          </span>
        )}
      </div>
      <p className="text-gray-700 text-sm font-normal mb-2">{label}</p>
    </div>
  );
}
