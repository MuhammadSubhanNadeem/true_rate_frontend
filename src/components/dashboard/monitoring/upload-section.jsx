export default function UploadSection({
  dueText,
  description,
  ctaLabel,
  onCta,
}) {
  const resolvedDueText = dueText ?? "Due: --";
  const resolvedDescription =
    description ?? "Required for next savings update.";
  const resolvedCtaLabel = ctaLabel ?? `Upload ${new Date().toLocaleString('en-US', { month: 'long' })} Data`;

  const handleClick = () => {
    if (typeof onCta === "function") {
      onCta();
    }
  };

  return (
    <div className="border border-gray-200 rounded-lg p-6 bg-white">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-black">Next Upload</h3>
          <p className="text-black font-semibold mt-2">
            {resolvedDueText}
          </p>
          <p className="text-gray-700 text-sm">
            {resolvedDescription}
          </p>
        </div>
        <button
          className="px-6 py-3 bg-accent text-white font-semibold rounded-md cursor-pointer hover:bg-accent/90 transition-colors whitespace-nowrap"
          onClick={handleClick}
        >
          {resolvedCtaLabel}
        </button>
      </div>
    </div>
  );
}
