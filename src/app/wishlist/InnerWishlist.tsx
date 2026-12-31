"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Heart, Loader2, Star, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { toast } from "@/components/ui/toast";
import { Product } from "@/interfaces/Product";
import { formatPrice } from "@/lib/utils";
import { wishlistService } from "@/services/WishlistService";
import { useStoreCounters } from "@/contexts/StoreCountersContext";
import AddToCartBtn from "@/components/product/AddToCartBtn";

export default function InnerWishlist({
  initialItems,
}: {
  initialItems: Product[];
}) {
  const [items, setItems] = useState<Product[]>(initialItems);
  const [removingId, setRemovingId] = useState<string | null>(null);
  const { syncWishlistIds } = useStoreCounters();

  async function handleRemove(productId: string) {
    setRemovingId(productId);
    try {
      const response = await wishlistService.removeProductFromWishlist(productId);
      setItems((prev) =>
        prev.filter((item) => (item._id || item.id) !== productId),
      );
      if (Array.isArray(response.data)) {
        syncWishlistIds(response.data);
      }
      toast.add({
        title: "Removed",
        description: response.message || "Removed from your wishlist.",
        type: "success",
      });
    } catch {
      toast.add({
        title: "Error",
        description: "Could not remove item from wishlist. Please try again.",
        type: "error",
      });
    } finally {
      setRemovingId(null);
    }
  }

  if (items.length === 0) {
    return (
      <main id="main-content" className="mx-auto max-w-2xl px-5 py-16 sm:py-24">
        <Card className="animate-fade-up rounded-[28px] border border-[#e2e5dc] bg-white ring-0 shadow-[0_18px_48px_-28px_rgba(29,44,38,0.18)] dark:border-[#2a3a32] dark:bg-[#192420]">
          <CardContent className="flex flex-col items-center justify-center px-6 py-16 text-center sm:px-10">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#edf2e5] text-[#5c754b] ring-8 ring-[#f3f6ee] dark:bg-[#24352d] dark:text-[#d0ed98] dark:ring-[#1e2b25]">
              <Heart className="h-9 w-9" strokeWidth={1.5} />
            </div>

            <h1 className="text-2xl font-semibold tracking-[-0.03em] text-[#192321] dark:text-[#eef2ea] sm:text-3xl">
              Your wishlist is empty
            </h1>
            <p className="mt-2.5 max-w-sm text-sm leading-6 text-[#596154] dark:text-[#a5b2a6]">
              Tap the heart icon on any product to save your favorites and come
              back to them anytime.
            </p>

            <div className="mt-8">
              <Link
                href="/products"
                className="inline-flex h-12 items-center gap-3 rounded-full bg-[#1d2c26] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#364e40] dark:bg-[#d0ed98] dark:text-[#14201b] dark:hover:bg-[#e2f7bb]"
              >
                Explore Products
                <ArrowRight className="h-4 w-4 text-[#d0ed98] dark:text-[#14201b]" />
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main
      id="main-content"
      className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:px-12"
    >
      {/* Header */}
      <header className="animate-fade-up mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#e2e5dc] pb-6 dark:border-[#2a3a32]">
        <div className="flex items-center gap-4">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-[#1d2c26] text-[#d0ed98] shadow-xs dark:bg-[#d0ed98] dark:text-[#14201b]">
            <Heart className="h-6 w-6" />
          </div>

          <div>
            <p className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#5c754b] dark:text-[#a8d46f]">
              <span className="size-1.5 rounded-full bg-[#577941] dark:bg-[#d0ed98]" />
              Saved favorites
            </p>
            <h1 className="text-3xl font-semibold tracking-[-0.04em] text-[#192321] dark:text-[#eef2ea]">
              My Wishlist<span className="text-[#63893d] dark:text-[#d0ed98]">.</span>
            </h1>
            <p className="mt-0.5 text-sm text-[#596154] dark:text-[#a5b2a6]">
              Products you&apos;ve saved for later
            </p>
          </div>
        </div>

        <span className="inline-flex items-center rounded-full border border-[#d9dfd3] bg-white px-4 py-1.5 text-xs font-semibold text-[#1d2c26] dark:border-[#2a3a32] dark:bg-[#192420] dark:text-[#d0ed98]">
          {items.length} {items.length === 1 ? "item" : "items"}
        </span>
      </header>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((product) => {
          const productId = product._id || product.id;
          const isRemoving = removingId === productId;

          return (
            <Card
              key={productId}
              className="group flex h-full w-full flex-col gap-0 overflow-hidden rounded-2xl border border-[#e2e5dc] bg-white p-0 text-[#192321] ring-0 shadow-[0_6px_24px_-16px_rgba(29,44,38,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#cdd7c1] dark:border-[#2a3a32] dark:bg-[#192420] dark:text-[#eef2ea]"
            >
              {/* Image */}
              <div className="relative aspect-3/4 overflow-hidden bg-[#f3f6ee] dark:bg-[#1e2b25]">
                <Link href={`/products/${productId}`} className="block h-full w-full">
                  <img
                    src={product.imageCover || product.images?.[0]}
                    alt={product.title}
                    className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                  />
                </Link>

                <Button
                  variant="secondary"
                  size="icon"
                  disabled={isRemoving}
                  onClick={() => handleRemove(productId)}
                  aria-label="Remove from wishlist"
                  className="absolute top-3 right-3 h-9 w-9 rounded-full border border-[#e2e5dc]/80 bg-white/90 text-rose-500 shadow-sm backdrop-blur-sm transition-colors hover:bg-rose-50 hover:text-rose-600 dark:border-[#2a3a32] dark:bg-[#192420]/90"
                >
                  {isRemoving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Trash2 className="h-4 w-4" />
                  )}
                </Button>
              </div>

              {/* Content */}
              <CardContent className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div className="space-y-3">
                  <div>
                    <Link
                      href={`/products/${productId}`}
                      className="line-clamp-1 text-[15px] font-semibold tracking-tight text-[#192321] transition-colors hover:text-[#577941] dark:text-[#eef2ea] dark:hover:text-[#d0ed98]"
                    >
                      {product.title}
                    </Link>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="inline-flex items-center gap-1 rounded-full bg-[#fafaf8] px-2 py-0.5 ring-1 ring-[#e2e5dc] dark:bg-[#22302a] dark:ring-[#2a3a32]">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        <span className="text-xs font-semibold text-[#192321] dark:text-[#eef2ea]">
                          {product.ratingsAverage}
                        </span>
                      </div>
                      <span className="text-xs text-[#74796f] dark:text-[#98a69a]">
                        ({product.ratingsQuantity} reviews)
                      </span>
                    </div>
                  </div>

                  <p className="text-lg font-bold tracking-tight text-[#1d2c26] dark:text-[#d0ed98]">
                    {formatPrice(product.price)}
                  </p>
                </div>
              </CardContent>

              <CardFooter className="mt-auto rounded-none border-0 bg-transparent p-4 pt-0 sm:p-5 sm:pt-0">
                <AddToCartBtn productId={productId} />
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </main>
  );
}
