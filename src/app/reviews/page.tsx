import Link from "next/link";
import { ArrowRight, MessageSquareText, Star } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { reviewsService } from "@/services/ReviewsService";

export const metadata = {
  title: "Customer Reviews | TechMart",
  description: "Read what shoppers are saying about TechMart products.",
};

export default async function ReviewsPage() {
  const response = await reviewsService.getAllReviews(1, 24);
  const reviews = response.data ?? [];

  return (
    <main
      id="main-content"
      className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:px-12"
    >
      <header className="animate-fade-up mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#e2e5dc] pb-6 dark:border-[#2a3a32]">
        <div className="flex items-center gap-4">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-[#1d2c26] text-[#d0ed98] shadow-xs dark:bg-[#d0ed98] dark:text-[#14201b]">
            <MessageSquareText className="size-6" />
          </div>
          <div>
            <p className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#5c754b] dark:text-[#a8d46f]">
              <span className="size-1.5 rounded-full bg-[#577941] dark:bg-[#d0ed98]" />
              Community feedback
            </p>
            <h1 className="text-3xl font-semibold tracking-[-0.04em] text-[#192321] dark:text-[#eef2ea] sm:text-4xl">
              All Reviews<span className="text-[#63893d] dark:text-[#d0ed98]">.</span>
            </h1>
          </div>
        </div>

        <span className="inline-flex items-center rounded-full border border-[#d9dfd3] bg-white px-4 py-1.5 text-xs font-semibold text-[#1d2c26] dark:border-[#2a3a32] dark:bg-[#192420] dark:text-[#d0ed98]">
          {response.results} total reviews
        </span>
      </header>

      {reviews.length === 0 ? (
        <div className="rounded-3xl border border-[#e2e5dc] bg-white px-6 py-16 text-center dark:border-[#2a3a32] dark:bg-[#192420]">
          <p className="text-base font-semibold text-[#192321] dark:text-[#eef2ea]">
            No reviews yet
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((item) => {
            const initial = (item.user?.name || "U")
              .trim()
              .charAt(0)
              .toUpperCase();

            return (
              <Link
                key={item._id}
                href={`/reviews/${item._id}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#e2e5dc] bg-white p-5 shadow-[0_6px_22px_-16px_rgba(29,44,38,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b9c6ad] dark:border-[#2a3a32] dark:bg-[#192420] dark:hover:border-[#3d5a46]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#1d2c26] text-xs font-bold text-[#d0ed98] dark:bg-[#d0ed98] dark:text-[#14201b]">
                        {initial}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#192321] dark:text-[#eef2ea]">
                          {item.user?.name || "Anonymous"}
                        </p>
                        <p className="text-[11px] text-[#74796f] dark:text-[#98a69a]">
                          {formatDate(item.createdAt)}
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1 rounded-full bg-[#fafaf8] px-2.5 py-1 ring-1 ring-[#e2e5dc] dark:bg-[#22302a] dark:ring-[#2a3a32]">
                      <Star className="size-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-xs font-semibold text-[#192321] dark:text-[#eef2ea]">
                        {item.rating}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 line-clamp-3 text-sm leading-6 text-[#404a3f] dark:text-[#c7d2c8]">
                    {item.review}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#e9ece4] pt-3 text-xs font-semibold text-[#405637] dark:border-[#2a3a32] dark:text-[#a8d46f]">
                  <span>View review</span>
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </main>
  );
}
