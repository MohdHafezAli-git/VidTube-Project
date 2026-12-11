import { Video } from "lucide-react";

function EmptyState({
  title = "Nothing to see here",
  description = "Videos will appear here when available.",
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">

      {/* Icon */}
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#1c1c1c]">
        <Video size={36} className="text-gray-500" />
      </div>

      {/* Title */}
      <h2 className="mb-2 text-xl font-semibold text-white">
        {title}
      </h2>

      {/* Description */}
      <p className="max-w-md text-sm text-gray-400">
        {description}
      </p>

    </div>
  );
}

export default EmptyState;