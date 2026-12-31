import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { reviewsService } from "@/services/ReviewsService";

type ReviewDetailsProps = {
  params: Promise<{
    reviewId: string;
  }>;
};

export async function generateMetadata({
  params,
}: ReviewDetailsProps): Promise<Metadata> {
  const { reviewId } = await params;
  const review = await reviewsService.getReviewById(reviewId);

  if (!review) {
    return { title: "Review Not Found | TechMart" };
  }

  return {
    title: `Review by ${review.user?.name || "Customer"} | TechMart`,
    description: review.review.slice(0, 160),
  };
}

export default async function ReviewDetailsPage({
  params,
}: ReviewDetailsProps) {
  const { reviewId } = await params;
  const review = await reviewsService.getReviewById(reviewId);

  if (!review) {
    notFound();
  }

  const initial = (review.user?.name || "U").trim().charAt(0).toUpperCase();

  return (
    <main
      id="main-content"
      className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-16"
    >
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap gap-4">
        <Link
          href="/reviews"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#596154] transition-colors hover:text-[#1d2c26] dark:text-[#a5b2a6] dark:hover:text-[#d0ed98]"
        >
          <ArrowLeft className="size-4" />
          Back to all reviews
        </Link>
      </nav>

      <article className="animate-fade-up rounded-[28px] border border-[#e2e5dc] bg-white p-6 shadow-[0_20px_50px_-30px_rgba(29,44,38,0.16)] dark:border-[#2a3a32] dark:bg-[#192420] sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e9ece4] pb-6 dark:border-[#2a3a32]">
          <div className="flex items-center gap-3.5">
            <span className="flex size-12 items-center justify-center rounded-full bg-[#1d2c26] text-base font-bold text-[#d0ed98] dark:bg-[#d0ed98] dark:text-[#14201b]">
              {initial}
            </span>
            <div>
              <h1 className="text-xl font-semibold tracking-tight text-[#192321] dark:text-[#eef2ea]">
                {review.user?.name || "Anonymous"}
              </h1>
              <p className="text-xs text-[#74796f] dark:text-[#98a69a]">
                Posted on {formatDate(review.createdAt)}
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-1 rounded-full bg-[#edf2e5] px-4 py-2 dark:bg-[#24352d]">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`size-4 ${
                  star <= Math.round(review.rating)
                    ? "fill-amber-400 text-amber-400"
                    : "text-[#c8d0c2] dark:text-[#3a4b41]"
                }`}
              />
            ))}
            <span className="ml-1.5 text-sm font-bold text-[#1d2c26] dark:text-[#d0ed98]">
              {review.rating}
            </span>
          </div>
        </div>

        <p className="my-8 text-base leading-8 text-[#192321] dark:text-[#eef2ea]">
          {review.review}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#e9ece4] pt-6 dark:border-[#2a3a32]">
          <p className="text-xs text-[#74796f] dark:text-[#98a69a]">
            Last updated: {formatDate(review.updatedAt)}
          </p>

          <Link
            href={`/products/${review.product}`}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1d2c26] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#364e40] dark:bg-[#d0ed98] dark:text-[#14201b] dark:hover:bg-[#e2f7bb]"
          >
            View reviewed product
            <ArrowRight className="size-3.5 text-[#d0ed98] dark:text-[#14201b]" />
          </Link>
        </div>
      </article>
    </main>
  );
}
