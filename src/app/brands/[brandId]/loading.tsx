import { Skeleton } from "@/components/ui/skeleton";

export default function BrandDetailsLoading() {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="Loading brand details"
      className="min-h-screen bg-[#fafaf8] px-5 py-10 dark:bg-[#111916] sm:px-8 sm:py-12 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Back link */}
        <Skeleton className="mb-6 h-5 w-36 rounded-md" />

        {/* Brand header card */}
        <div className="mb-10 flex flex-col items-start gap-6 rounded-[28px] border border-[#e2e5dc] bg-white p-6 dark:border-[#2a3a32] dark:bg-[#192420] sm:flex-row sm:items-center sm:p-8 lg:p-10">
          <Skeleton className="size-28 shrink-0 rounded-2xl sm:size-32" />
          <div className="flex-1 space-y-3">
            <Skeleton className="h-3 w-28 rounded-full" />
            <Skeleton className="h-9 w-48 rounded-xl sm:h-10 sm:w-60" />
            <div className="flex gap-2.5 pt-1">
              <Skeleton className="h-6 w-24 rounded-full" />
              <Skeleton className="h-6 w-24 rounded-full" />
            </div>
          </div>
        </div>

        {/* Section title */}
        <div className="mb-6 border-b border-[#e2e5dc] pb-4 dark:border-[#2a3a32]">
          <Skeleton className="h-7 w-52 rounded-lg" />
        </div>

        {/* Product cards grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#e2e5dc] bg-white dark:border-[#2a3a32] dark:bg-[#192420]"
            >
              <Skeleton className="aspect-3/4 w-full rounded-none" />
              <div className="space-y-3 p-4 sm:p-5">
                <Skeleton className="h-4.5 w-4/5 rounded-md" />
                <Skeleton className="h-4 w-1/2 rounded-md" />
                <Skeleton className="h-6 w-24 rounded-md" />
              </div>
              <div className="p-4 pt-0 sm:p-5 sm:pt-0">
                <Skeleton className="h-11 w-full rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading brand details...</span>
    </main>
  );
}
