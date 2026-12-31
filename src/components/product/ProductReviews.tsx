"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import {
  Check,
  Loader2,
  MessageSquarePlus,
  Pencil,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { Review } from "@/interfaces/Review";
import { formatDate } from "@/lib/utils";
import { reviewsService } from "@/services/ReviewsService";

interface ProductReviewsProps {
  productId: string;
  ratingsAverage: number;
  ratingsQuantity: number;
}

function StarPicker({
  value,
  onChange,
  disabled = false,
}: {
  value: number;
  onChange: (next: number) => void;
  disabled?: boolean;
}) {
  const [hovered, setHovered] = useState(0);
  const display = hovered || value;

  return (
    <div
      role="radiogroup"
      aria-label="Select rating"
      className="inline-flex items-center gap-1"
      onMouseLeave={() => setHovered(0)}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={value === star}
          aria-label={`${star} ${star === 1 ? "star" : "stars"}`}
          disabled={disabled}
          onMouseEnter={() => setHovered(star)}
          onClick={() => onChange(star)}
          className="rounded-md p-0.5 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-[#577941] disabled:cursor-not-allowed"
        >
          <Star
            className={`size-5 transition-colors ${
              star <= display
                ? "fill-amber-400 text-amber-400"
                : "text-[#c8d0c2] dark:text-[#3a4b41]"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

function ReviewStars({ rating }: { rating: number }) {
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`size-3.5 ${
            star <= Math.round(rating)
              ? "fill-amber-400 text-amber-400"
              : "text-[#d5dcd0] dark:text-[#35463c]"
          }`}
        />
      ))}
    </div>
  );
}

export default function ProductReviews({
  productId,
  ratingsAverage,
  ratingsQuantity,
}: ProductReviewsProps) {
  const { data: session } = useSession();
  const currentUserId = reviewsService.getUserIdFromToken(session?.user?.token);

  const [reviews, setReviews] = useState<Review[]>([]);
  const [totalCount, setTotalCount] = useState(ratingsQuantity);
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Create form state
  const [newRating, setNewRating] = useState(5);
  const [newReviewText, setNewReviewText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editRating, setEditRating] = useState(5);
  const [editText, setEditText] = useState("");
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  // Delete state
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      setIsLoading(true);
      try {
        const res = await reviewsService.getReviewsForProduct(productId, 1, 6);
        if (!active) return;
        setReviews(res.data ?? []);
        setTotalCount(res.results ?? ratingsQuantity);
        setPage(res.metadata?.currentPage ?? 1);
        setHasNextPage(Boolean(res.metadata?.nextPage));
      } finally {
        if (active) setIsLoading(false);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [productId, ratingsQuantity]);

  async function handleLoadMore() {
    if (isLoadingMore || !hasNextPage) return;
    setIsLoadingMore(true);
    try {
      const nextPage = page + 1;
      const res = await reviewsService.getReviewsForProduct(
        productId,
        nextPage,
        6,
      );
      setReviews((prev) => [...prev, ...(res.data ?? [])]);
      setPage(res.metadata?.currentPage ?? nextPage);
      setHasNextPage(Boolean(res.metadata?.nextPage));
    } finally {
      setIsLoadingMore(false);
    }
  }

  async function handleCreateReview(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = newReviewText.trim();
    if (!trimmed) {
      toast.add({
        title: "Missing review text",
        description: "Please write a short comment before submitting.",
        type: "error",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await reviewsService.createReviewForProduct(productId, {
        review: trimmed,
        rating: newRating,
      });

      if (!result.ok) {
        toast.add({
          title: "Could not post review",
          description: result.message,
          type: "error",
        });
        return;
      }

      setNewReviewText("");
      setNewRating(5);
      // Reload page 1 so user object (name) is populated accurately from server
      const refreshed = await reviewsService.getReviewsForProduct(
        productId,
        1,
        6,
      );
      setReviews(refreshed.data ?? []);
      setTotalCount(refreshed.results ?? totalCount + 1);
      setPage(refreshed.metadata?.currentPage ?? 1);
      setHasNextPage(Boolean(refreshed.metadata?.nextPage));

      toast.add({
        title: "Review posted",
        description: "Thanks for sharing your feedback!",
        type: "success",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  function startEdit(item: Review) {
    setEditingId(item._id);
    setEditRating(item.rating);
    setEditText(item.review);
  }

  function cancelEdit() {
    setEditingId(null);
    setEditText("");
    setEditRating(5);
  }

  async function handleSaveEdit(reviewId: string) {
    const trimmed = editText.trim();
    if (!trimmed) {
      toast.add({
        title: "Review cannot be empty",
        description: "Please enter your updated review text.",
        type: "error",
      });
      return;
    }

    setIsSavingEdit(true);
    try {
      const result = await reviewsService.updateReview(reviewId, {
        review: trimmed,
        rating: editRating,
      });

      if (!result.ok || !result.data) {
        toast.add({
          title: "Update failed",
          description: result.message,
          type: "error",
        });
        return;
      }

      setReviews((prev) =>
        prev.map((r) =>
          r._id === reviewId
            ? {
                ...r,
                review: result.data!.review,
                rating: result.data!.rating,
                updatedAt: result.data!.updatedAt,
              }
            : r,
        ),
      );
      cancelEdit();
      toast.add({
        title: "Review updated",
        description: "Your changes have been saved.",
        type: "success",
      });
    } finally {
      setIsSavingEdit(false);
    }
  }

  async function handleDelete(reviewId: string) {
    setDeletingId(reviewId);
    try {
      const result = await reviewsService.deleteReview(reviewId);
      if (!result.ok) {
        toast.add({
          title: "Delete failed",
          description: result.message,
          type: "error",
        });
        return;
      }

      setReviews((prev) => prev.filter((r) => r._id !== reviewId));
      setTotalCount((prev) => Math.max(0, prev - 1));
      toast.add({
        title: "Review deleted",
        description: "Your review has been removed.",
        type: "success",
      });
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section
      aria-labelledby="reviews-heading"
      className="mt-10 rounded-[28px] border border-[#e2e5dc] bg-white p-5 shadow-[0_20px_50px_-30px_rgba(29,44,38,0.14)] dark:border-[#2a3a32] dark:bg-[#192420] sm:p-8 lg:p-10"
    >
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#e9ece4] pb-6 dark:border-[#2a3a32]">
        <div>
          <p className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#5c754b] dark:text-[#a8d46f]">
            <span className="size-1.5 rounded-full bg-[#577941] dark:bg-[#d0ed98]" />
            Customer feedback
          </p>
          <h2
            id="reviews-heading"
            className="text-2xl font-semibold tracking-[-0.03em] text-[#192321] dark:text-[#eef2ea] sm:text-3xl"
          >
            Reviews<span className="text-[#63893d] dark:text-[#d0ed98]">.</span>
          </h2>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-[#e9ece4] bg-[#fafaf8] px-4 py-2.5 dark:border-[#2a3a32] dark:bg-[#141d19]">
          <span className="text-2xl font-bold text-[#1d2c26] dark:text-[#d0ed98]">
            {ratingsAverage}
          </span>
          <div>
            <ReviewStars rating={ratingsAverage} />
            <p className="text-[11px] font-medium text-[#626b5f] dark:text-[#98a69a]">
              {totalCount} {totalCount === 1 ? "review" : "reviews"}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.4fr] lg:gap-10">
        {/* Write a Review Form */}
        <form
          onSubmit={handleCreateReview}
          className="h-fit space-y-4 rounded-2xl border border-[#e9ece4] bg-[#fafaf8] p-5 dark:border-[#2a3a32] dark:bg-[#141d19]"
        >
          <div className="flex items-center gap-2 text-sm font-semibold text-[#1d2c26] dark:text-[#eef2ea]">
            <MessageSquarePlus className="size-4 text-[#577941] dark:text-[#d0ed98]" />
            Write a review
          </div>

          <div className="space-y-1.5">
            <span className="block text-xs font-medium text-[#596154] dark:text-[#a5b2a6]">
              Your rating
            </span>
            <StarPicker
              value={newRating}
              onChange={setNewRating}
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="new-review-text"
              className="block text-xs font-medium text-[#596154] dark:text-[#a5b2a6]"
            >
              Your comment
            </label>
            <textarea
              id="new-review-text"
              rows={4}
              value={newReviewText}
              onChange={(e) => setNewReviewText(e.target.value)}
              placeholder="Share what you liked or disliked about this product..."
              disabled={isSubmitting}
              className="w-full resize-y rounded-xl border border-[#d9dfd3] bg-white p-3 text-sm text-[#192321] outline-none transition-colors placeholder:text-[#8c9286] focus:border-[#577941] focus:ring-2 focus:ring-[#577941]/20 disabled:opacity-60 dark:border-[#2a3a32] dark:bg-[#192420] dark:text-[#eef2ea]"
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-11 w-full rounded-full bg-[#1d2c26] text-sm font-semibold text-white transition-colors hover:bg-[#364e40] dark:bg-[#d0ed98] dark:text-[#14201b] dark:hover:bg-[#e2f7bb]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Posting...
              </>
            ) : (
              "Submit Review"
            )}
          </Button>
        </form>

        {/* Reviews List */}
        <div className="space-y-4">
          {isLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="h-28 animate-pulse rounded-2xl border border-[#e9ece4] bg-[#f3f6ee] dark:border-[#2a3a32] dark:bg-[#1e2b25]"
                />
              ))}
            </div>
          ) : reviews.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#d9dfd3] bg-[#fafaf8] px-6 py-12 text-center dark:border-[#2a3a32] dark:bg-[#141d19]">
              <Star className="mb-3 size-8 text-[#a5b2a6]" strokeWidth={1.5} />
              <p className="text-sm font-semibold text-[#192321] dark:text-[#eef2ea]">
                No reviews yet
              </p>
              <p className="mt-1 text-xs text-[#626b5f] dark:text-[#98a69a]">
                Be the first to share your thoughts about this product.
              </p>
            </div>
          ) : (
            <>
              {reviews.map((item) => {
                const isOwner = Boolean(
                  currentUserId && item.user?._id === currentUserId,
                );
                const isEditing = editingId === item._id;
                const isDeleting = deletingId === item._id;
                const initial = (item.user?.name || "U")
                  .trim()
                  .charAt(0)
                  .toUpperCase();

                return (
                  <article
                    key={item._id}
                    className="rounded-2xl border border-[#e9ece4] bg-[#fafaf8] p-5 transition-colors hover:border-[#cdd7c1] dark:border-[#2a3a32] dark:bg-[#141d19]"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#1d2c26] text-sm font-bold text-[#d0ed98] dark:bg-[#d0ed98] dark:text-[#14201b]">
                          {initial}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-semibold text-[#192321] dark:text-[#eef2ea]">
                              {item.user?.name || "Anonymous"}
                            </span>
                            {isOwner && (
                              <span className="rounded-full bg-[#edf2e5] px-2 py-0.5 text-[10px] font-semibold text-[#405637] dark:bg-[#24352d] dark:text-[#d0ed98]">
                                You
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#74796f] dark:text-[#98a69a]">
                            {formatDate(item.createdAt)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {!isEditing && <ReviewStars rating={item.rating} />}
                        {isOwner && !isEditing && (
                          <div className="ml-1 flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => startEdit(item)}
                              aria-label="Edit review"
                              className="flex size-8 items-center justify-center rounded-lg text-[#596154] transition-colors hover:bg-[#edf2e5] hover:text-[#1d2c26] dark:text-[#a5b2a6] dark:hover:bg-[#24352d] dark:hover:text-[#d0ed98]"
                            >
                              <Pencil className="size-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(item._id)}
                              disabled={isDeleting}
                              aria-label="Delete review"
                              className="flex size-8 items-center justify-center rounded-lg text-[#596154] transition-colors hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50 dark:text-[#a5b2a6] dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
                            >
                              {isDeleting ? (
                                <Loader2 className="size-3.5 animate-spin" />
                              ) : (
                                <Trash2 className="size-3.5" />
                              )}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {isEditing ? (
                      <div className="mt-4 space-y-3">
                        <StarPicker
                          value={editRating}
                          onChange={setEditRating}
                          disabled={isSavingEdit}
                        />
                        <textarea
                          rows={3}
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          disabled={isSavingEdit}
                          className="w-full resize-y rounded-xl border border-[#d9dfd3] bg-white p-3 text-sm text-[#192321] outline-none focus:border-[#577941] focus:ring-2 focus:ring-[#577941]/20 dark:border-[#2a3a32] dark:bg-[#192420] dark:text-[#eef2ea]"
                        />
                        <div className="flex flex-wrap gap-2">
                          <Button
                            type="button"
                            size="sm"
                            disabled={isSavingEdit}
                            onClick={() => handleSaveEdit(item._id)}
                            className="h-9 rounded-full bg-[#1d2c26] px-4 text-xs font-semibold text-white hover:bg-[#364e40] dark:bg-[#d0ed98] dark:text-[#14201b]"
                          >
                            {isSavingEdit ? (
                              <Loader2 className="mr-1.5 size-3.5 animate-spin" />
                            ) : (
                              <Check className="mr-1.5 size-3.5" />
                            )}
                            Save
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={isSavingEdit}
                            onClick={cancelEdit}
                            className="h-9 rounded-full border-[#d9dfd3] px-4 text-xs font-semibold dark:border-[#2a3a32]"
                          >
                            <X className="mr-1.5 size-3.5" />
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-3.5 flex flex-col gap-2">
                        <p className="text-sm leading-6 text-[#404a3f] dark:text-[#c7d2c8]">
                          {item.review}
                        </p>
                        <Link
                          href={`/reviews/${item._id}`}
                          className="w-fit text-[11px] font-medium text-[#5c754b] underline-offset-2 hover:underline dark:text-[#a8d46f]"
                        >
                          View review details
                        </Link>
                      </div>
                    )}
                  </article>
                );
              })}

              {hasNextPage && (
                <div className="pt-2 text-center">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={isLoadingMore}
                    onClick={handleLoadMore}
                    className="h-10 rounded-full border-[#d9dfd3] bg-white px-6 text-xs font-semibold text-[#1d2c26] hover:bg-[#edf2e5] dark:border-[#2a3a32] dark:bg-[#192420] dark:text-[#d0ed98] dark:hover:bg-[#24352d]"
                  >
                    {isLoadingMore ? (
                      <>
                        <Loader2 className="mr-2 size-3.5 animate-spin" />
                        Loading...
                      </>
                    ) : (
                      "Load more reviews"
                    )}
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
