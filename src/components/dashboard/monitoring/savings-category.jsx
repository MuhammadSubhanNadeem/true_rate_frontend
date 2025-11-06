import Image from "next/image";

export default function SavingsCategory() {
  const categories = [
    {
      name: "Level 2/3 Data",
      amount: "$21000",
      icon: "/dashboard/monitoring/graph.svg",
      width: 15,
      height: 15,
    },
    {
      name: "Capture Timing",
      amount: "$13,000",
      icon: "/dashboard/monitoring/clock.svg",
      width: 14,
      height: 14,
    },
    {
      name: "AVS/ZIP",
      amount: "$10,000",
      icon: "/dashboard/monitoring/location.svg",
      width: 12,
      height: 12,
    },
  ];

  return (
    <div className="border border-gray-200 rounded-lg p-6 mb-8 bg-white">
      <h2 className="text-lg font-bold text-black mb-6">Savings by Category</h2>
      <div className="space-y-4">
        {categories.map((category, index) => (
          <div
            key={index}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-gray-200 last:border-b-0"
          >
            <div className="flex items-center gap-3 mb-2 sm:mb-0">
              <Image
                src={category.icon}
                width={category.width}
                height={category.height}
                alt={category.name}
              />
              <span className="text-black font-medium">{category.name}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-orange-500 font-bold">
                {category.amount}
              </span>
              <button className="text-gray-700 text-sm font-medium hover:text-black border px-3 py-1 rounded-sm cursor-pointer hover:bg-gray-100">
                View
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
