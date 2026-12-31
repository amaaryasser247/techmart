import { Skeleton } from "@/components/ui/skeleton";

export default function CategoriesLoading() {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="Loading categories"
      className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:px-12"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#e2e5dc] pb-6 dark:border-[#2a3a32]">
        <div className="space-y-3">
          <Skeleton className="h-3 w-32 rounded-full" />
          <Skeleton className="h-9 w-52 rounded-xl sm:h-10 sm:w-60" />
          <Skeleton className="h-4 w-72 max-w-full rounded-md" />
        </div>
        <div className="flex gap-3">
          <Skeleton className="h-7 w-24 rounded-full" />
          <Skeleton className="h-10.5 w-36 rounded-full" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {Array.from({ length: 10 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-[#e2e5dc] bg-white dark:border-[#2a3a32] dark:bg-[#192420]"
          >
            <Skeleton className="aspect-4/3 w-full rounded-none" />
            <div className="flex items-center justify-between p-4">
              <Skeleton className="h-4 w-24 rounded-md" />
              <Skeleton className="size-3.5 rounded-full" />
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">Loading categories...</span>
    </main>
  );
}
