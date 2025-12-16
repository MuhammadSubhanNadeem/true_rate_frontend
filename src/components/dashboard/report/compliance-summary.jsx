import { Card } from "@/components/ui/card";

export function ComplianceSummary({ data }) {
  const { passed, missing_fields, observed_at } = data || {};
  const isPass = passed === true;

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

        {!isPass && missing_fields && missing_fields.length > 0 && (
          <div className="flex items-center justify-between gap-2">
            <span className="text-black">Missing:</span>
            <span className="w-full text-sm flex items-center justify-end gap-2 flex-wrap">
              {missing_fields.map((field, idx) => (
                <p key={idx} className="text-gray-800 bg-gray-300 px-4 py-1 rounded-full font-medium">
                  {field}
                </p>
              ))}
            </span>
          </div>
        )}

        {observed_at && (
          <p className="text-xs text-gray-700 pt-2">
            Observed at: {new Date(observed_at).toLocaleString()}
          </p>
        )}
      </div>
    </Card>
  );
}
