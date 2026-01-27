/**
 * Reusable Skeleton Loader Component
 */

export default function Skeleton({ type = "category", count = 1 }) {
  const skeletons = Array.from({ length: count }, (_, i) => i);

  // Updated product card skeleton to match new design
  if (type === "product-card") {
    return (
      <>
        {skeletons.map((i) => (
          <div key={i} className="animate-pulse">
            <div className="flex items-center gap-5">
              {/* Image skeleton */}
              <div className="w-28 h-28 flex-shrink-0 rounded-lg bg-gradient-to-br from-gray-200 to-gray-300"></div>

              {/* Content skeleton */}
              <div className="flex-1 space-y-3">
                <div>
                  <div className="h-5 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-1/2"></div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-full"></div>
                  <div className="h-3 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-5/6"></div>
                </div>
                <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-24"></div>
              </div>
            </div>
          </div>
        ))}
      </>
    );
  }

  // Original skeleton types remain the same...
  if (type === "category") {
    return (
      <>
        {skeletons.map((i) => (
          <div key={i} className="px-4 py-2.5 animate-pulse">
            <div className="flex items-center gap-2.5">
              <div className="w-4 h-4 bg-gray-200 rounded"></div>
              <div className="h-3 bg-gray-200 rounded flex-1"></div>
              <div className="w-3 h-3 bg-gray-200 rounded"></div>
            </div>
          </div>
        ))}
      </>
    );
  }

  if (type === "subcategory") {
    return (
      <>
        {skeletons.map((i) => (
          <div key={i} className="pl-6 px-4 py-1.5 animate-pulse">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gray-200 rounded"></div>
              <div className="h-2.5 bg-gray-200 rounded flex-1"></div>
              <div className="w-2.5 h-2.5 bg-gray-200 rounded"></div>
            </div>
          </div>
        ))}
      </>
    );
  }

  if (type === "childcategory") {
    return (
      <>
        {skeletons.map((i) => (
          <div key={i} className="pl-10 px-4 py-1 animate-pulse">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gray-200 rounded-full"></div>
              <div className="h-2 bg-gray-200 rounded flex-1"></div>
            </div>
          </div>
        ))}
      </>
    );
  }

  if (type === "table-row") {
    return (
      <>
        {skeletons.map((i) => (
          <div key={i} className="px-4 py-3 animate-pulse">
            <div className="flex items-center gap-4">
              <div className="w-6 h-6 bg-gray-200 rounded"></div>
              <div className="flex-1 space-y-2">
                <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                <div className="h-2.5 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          </div>
        ))}
      </>
    );
  }

  if (type === "card") {
    return (
      <>
        {skeletons.map((i) => (
          <div key={i} className="p-4 animate-pulse">
            <div className="w-full h-32 bg-gray-200 rounded mb-3"></div>
            <div className="space-y-2">
              <div className="h-3 bg-gray-200 rounded w-5/6"></div>
              <div className="h-2.5 bg-gray-200 rounded w-3/4"></div>
              <div className="h-2 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>
        ))}
      </>
    );
  }

  if (type === "list-item") {
    return (
      <>
        {skeletons.map((i) => (
          <div
            key={i}
            className="px-4 py-3 border-b border-gray-100 animate-pulse last:border-b-0"
          >
            <div className="flex items-center gap-3">
              <div className="w-28 h-28 bg-gray-200 rounded-lg flex-shrink-0"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                <div className="h-3 bg-gray-200 rounded w-full"></div>
              </div>
            </div>
          </div>
        ))}
      </>
    );
  }

  if (type === "video-card") {
    return (
      <>
        {skeletons.map((i) => (
          <div
            key={i}
            className="rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm animate-pulse"
          >
            <div className="w-full aspect-video bg-gray-200"></div>
            <div className="p-4 space-y-3">
              <div className="h-4 bg-gray-200 rounded w-4/5"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>
        ))}
      </>
    );
  }

  return null;
}