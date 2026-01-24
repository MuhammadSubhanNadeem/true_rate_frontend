export function getNextValidDateFormatted(lastUploadDate) {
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
    month: "short",
    day: "2-digit",
  });
}
