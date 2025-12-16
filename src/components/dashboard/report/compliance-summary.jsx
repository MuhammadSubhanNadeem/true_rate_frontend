import { Card } from "@/components/ui/card";
function formatDateTimeUTC(dateStr) {
  const date = new Date(dateStr);
  
  // Array to map month numbers to names
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  // Extract parts using UTC methods to prevent timezone shifting
  const month = months[date.getUTCMonth()];
  const day = date.getUTCDate();
  const year = date.getUTCFullYear();
  const hours = date.getUTCHours(); // 0-23
  
  // Pad minutes with a leading '0' if less than 10 (e.g., 5 becomes "05")
  const minutes = date.getUTCMinutes().toString().padStart(2, '0');

  return `${month} ${day}, ${year}, ${hours}:${minutes} UTC`;
}
export function ComplianceSummary({ data }) {
  const { pass, missing, observed_at } = data || {};
  const isPass = pass === true;
  let formatedObservedDate = formatDateTimeUTC(observed_at);

  return (
    <Card className="bg-gray-100 p-4 md:p-6 border-none">
      <h3 className="text-base md:text-lg font-bold text-black mb-4">
        Compliance Summary
      </h3>

      <div className="space-y-3 text-xs md:text-sm">
        <div className="flex items-center justify-between">
          <span className="text-black">Pass:</span>
          {isPass ? (
            <span className="text-green-600 text-sm font-black px-4 py-1 rounded-full bg-green-400/20">
              ✓ <span className="font-normal text-green-800">True</span>
            </span>
          ) : (
            <span className="text-red-600 text-sm font-black px-4 py-1 rounded-full bg-red-400/20">
              ✕ <span className="font-normal text-red-800">False</span>
            </span>
          )}
        </div>

        {!isPass && missing && missing.length > 0 && (
          <div className="flex flex-col items-start justify-between gap-2">
            <span className="text-black">Missing:</span>
            <span className="w-full text-sm flex items-center justify-start gap-1 flex-wrap">
              {missing.map((field, idx) => (
                <p key={idx} className="text-gray-800 bg-gray-300 px-3 py-1 rounded-full text-xs xl:text-md">
                  {field}
                </p>
              ))}
            </span>
          </div>
        )}

        {observed_at && (
          <p className="text-xs text-gray-700 pt-2">
            Observed at: {formatedObservedDate || "--"}
          </p>
        )}
      </div>
    </Card>
  );
}
