export default function ReportSection({
  title,
  description,
  buttonLabel,
  href,
  onAction,
}) {
  const resolvedTitle =
    title ?? `View Detailed Report for ${new Date().toLocaleString('en-US', { month: 'long' })} 2025`;
  const resolvedDescription =
    description ?? "Download or compare monthly performance";
  const resolvedButtonLabel = buttonLabel ?? "View Detailed Report";

  const handleClick = () => {
    if (typeof onAction === "function") {
      onAction();
      return;
    }
    if (href) {
      window.location.href = href;
    }
  };

  return (
    <div className="border-t border-gray-300 p-6 sm:p-8 text-center mb-8">
      <h3 className="text-lg font-bold text-black mb-2">
        {resolvedTitle}
      </h3>
      <p className="text-gray-700 text-sm mb-6">
        {resolvedDescription}
      </p>
      <button
        className="px-6 py-3 bg-accent text-white font-semibold rounded-md hover:bg-accent/90 cursor-pointer transition-colors"
        onClick={handleClick}
      >
        {resolvedButtonLabel}
      </button>
    </div>
  );
}
