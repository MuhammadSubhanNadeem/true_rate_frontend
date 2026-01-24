import { Button } from "@/components/ui/button";
import Image from "next/image";
function getNextValidDateFormatted(lastUploadDate) {
  const lastDate = new Date(lastUploadDate);

  const addedMonthDate = new Date(lastDate);
  addedMonthDate.setMonth(addedMonthDate.getMonth() + 1);

  const now = new Date();

  let resultDate;
  if (addedMonthDate > now) {
    resultDate = addedMonthDate;
  } else {
    resultDate = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  }

  return resultDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "2-digit",
  });
}

export function NextUpload({ lastUploadDate, nextUploadDate }) {
  const formattedLastUpload = lastUploadDate
    ? new Date(lastUploadDate).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "No previous upload";

    // const formattedNextUploadDate = nextUploadDate
    // ? new Date(nextUploadDate).toLocaleDateString("en-US", {
    //     month: "long",
    //     day: "numeric",
    //     year: "numeric",
    //   })
    // : "No previous upload";
    const formattedNextUploadDate = getNextValidDateFormatted(lastUploadDate) || "No previous upload";
  return (
    <div className="w-full bg-card rounded-lg p-6 border border-border">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-black">Next Upload</h2>
        <span className="text-xs font-semibold text-accent bg-accent/15 rounded-2xl px-2 py-1 text-center content-center">
          Due Soon
        </span>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-start  gap-3">
          <div
            className={`w-10 h-10 relative bg-accent/15 rounded-md flex items-center justify-center`}
          >
            <Image
              src={"/dashboard/overview/action/calender.svg"}
              width={17}
              height={17}
              alt="Calender Icon"
            />
          </div>
          <div>
            <p className="text-lg font-semibold text-black">{formattedNextUploadDate}</p>
            <p className="text-xs text-gray-700 mb-1">
              Monthly monitoring upload
            </p>
          </div>
        </div>

        <div className="bg-blue-50 rounded-md p-3">
          <p className="text-[11px] text-gray-700 font-semibold">
            Upload your {new Date().toLocaleString('en-US', { month: 'long' })
} transaction CSV to calculate verified savings
            for the month.
          </p>
          <p className="text-xs text-gray-600 mt-2">
            Last upload: {formattedLastUpload}
          </p>
        </div>

        <Button className="w-full bg-accent hover:bg-accent/90 text-white font-semibold cursor-pointer rounded-md">
          Upload {new Date().toLocaleString('en-US', { month: 'long' })
} Data
        </Button>
      </div>
    </div>
  );
}
