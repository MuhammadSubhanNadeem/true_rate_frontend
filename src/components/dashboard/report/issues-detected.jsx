import { Card } from "@/components/ui/card";

export function IssuesDetected({ issues }) {
  return (
    <Card className="bg-gray-100 p-4 md:p-6 border-none">
      <div className="flex items-center justify-between gap-6 md:gap-8 mb-4 text-xs md:text-sm font-semibold text-black">
        <h2 className="text-lg md:text-xl font-bold text-black mb-4">
          Issues Detected
        </h2>
        {/* High, Medium, Low labels */}
        <div className="flex gap-6 md:gap-8 mb-4 text-xs md:text-sm font-semibold text-black">
          <span>High</span>
          <span>Medium</span>
          <span>Low</span>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-lg">
        <table className="w-full text-xs md:text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-2 md:px-4 text-gray-700 font-semibold">
                Category
              </th>
              <th className="text-left py-3 px-2 md:px-4 text-gray-700 font-semibold">
                Issue Code
              </th>
              <th className="text-left py-3 px-2 md:px-4 text-gray-700 font-semibold">
                Affected Tests
              </th>
              <th className="text-left py-3 px-2 md:px-4 text-gray-700 font-semibold">
                %
              </th>
              <th className="text-left py-3 px-2 md:px-4 text-gray-700 font-semibold">
                Annual Impact
              </th>
              <th className="text-left py-3 px-2 md:px-4 text-gray-700 font-semibold">
                N/s
              </th>
              <th className="text-left py-3 px-2 md:px-4 text-gray-700 font-semibold">
                Severity
              </th>
            </tr>
          </thead>
          <tbody>
            {issues.map((issue, index) => (
              <tr
                key={index}
                className="border-l-4 border-b border-b-gray-200 border-gray-300 hover:bg-gray-50"
              >
                <td className="py-3 px-2 md:px-4 text-black">
                  {issue.category}
                </td>
                <td className="py-3 px-2 md:px-4 text-black">
                  {issue.issueCode}
                </td>
                <td className="py-3 px-2 md:px-4 text-black">
                  {issue.affectedTests}
                </td>
                <td className="py-3 px-2 md:px-4 text-black">
                  {issue.percentage}
                </td>
                <td className="py-3 px-2 md:px-4 text-black">
                  {issue.annualImpact}
                </td>
                <td className="py-3 px-2 md:px-4 text-black">{issue.ns}</td>
                <td className="py-3 px-2 md:px-4">
                  <span
                    className={`font-semibold px-3 py-1 rounded-2xl ${
                      issue.severity === "High"
                        ? "text-red-600 bg-red-600/20"
                        : issue.severity === "Medium"
                        ? "text-yellow-600 bg-yellow-600/20"
                        : "text-green-600 bg-green-600/20"
                    }`}
                  >
                    {issue.severity}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
