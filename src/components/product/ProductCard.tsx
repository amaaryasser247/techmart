"use client";

import { useState } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Heart,
  Star,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/utils";
import { Product } from "@/interfaces/Product";
import { wishlistService } from "@/services/WishlistService";
import { toast } from "@/components/ui/toast";
import { useStoreCounters } from "@/contexts/StoreCountersContext";
import AddToCartBtn from "./AddToCartBtn";
import Image from "next/image";


export function ProductCard({
  images,
  id,
  title,
  ratingsAverage,
  ratingsQuantity,
  price,
}: Product) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { status } = useSession();
  const router = useRouter();
  const { wishlistIds, syncWishlistIds } = useStoreCounters();
  const isWishlisted = wishlistIds.has(id);
  const [isWishlistLoading, setIsWishlistLoading] = useState(false);

  const handleToggleWishlist = async (
    e: React.MouseEvent<HTMLButtonElement>,
  ) => {
    e.stopPropagation();
    if (status !== "authenticated") {
      toast.add({
        title: "Sign in required",
        description: "Please sign in to save items to your wishlist.",
        type: "info",
      });
      router.push("/auth/signin");
      return;
    }
    if (isWishlistLoading) return;

    const nextState = !isWishlisted;
    setIsWishlistLoading(true);
    try {
      if (nextState) {
        const res = await wishlistService.addProductToWishlist(id);
        if (Array.isArray(res.data)) {
          syncWishlistIds(res.data);
        }
        toast.add({
          title: "Saved to wishlist",
          description: res.message,
          type: "success",
        });
      } else {
        const res = await wishlistService.removeProductFromWishlist(id);
        if (Array.isArray(res.data)) {
          syncWishlistIds(res.data);
        }
        toast.add({
          title: "Removed from wishlist",
          description: res.message,
          type: "success",
        });
      }
    } catch {
      toast.add({
        title: "Error",
        description: "Could not update wishlist. Please try again.",
        type: "error",
      });
    } finally {
      setIsWishlistLoading(false);
    }
  };


  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };




  const originalPrice = price + 200;
  const discountPercent = Math.round(
    ((originalPrice - price) / originalPrice) * 100
  );

  return (
    <Card className="group flex h-full w-full flex-col gap-0 overflow-hidden rounded-2xl border border-[#e2e5dc] bg-white p-0 text-[#192321] ring-0 shadow-[0_6px_24px_-16px_rgba(29,44,38,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#cdd7c1] hover:shadow-[0_20px_42px_-24px_rgba(29,44,38,0.28)] dark:border-[#2a3a32] dark:bg-[#192420] dark:text-[#eef2ea] dark:hover:border-[#3d5a46]">
      {/* Image carousel */}
      <div className="relative aspect-3/4 overflow-hidden bg-[#f3f6ee] p-0 dark:bg-[#1e2b25]">
        <Image
          key={currentImageIndex}
          src={images[currentImageIndex]}
          alt={`${title} - View ${currentImageIndex + 1}`}
          className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
          width={360}
          height={360}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />

        {/* Discount badge */}
        {discountPercent > 0 && (
          <span className="absolute top-3 left-3 rounded-full bg-[#1d2c26]/95 px-2.5 py-1 text-[10px] font-bold tracking-wide text-[#d0ed98] shadow-xs">
            -{discountPercent}%
          </span>
        )}

        {/* Navigation arrows */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-between p-2.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <Button
            variant="secondary"
            size="icon"
            aria-label="Previous image"
            className="pointer-events-auto h-8.5 w-8.5 rounded-full border border-[#e2e5dc] bg-white/95 text-[#1d2c26] shadow-sm transition-colors hover:bg-[#1d2c26] hover:text-white dark:border-[#2a3a32] dark:bg-[#192420]/95 dark:text-[#eef2ea] dark:hover:bg-[#d0ed98] dark:hover:text-[#14201b]"
            onClick={prevImage}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            aria-label="Next image"
            className="pointer-events-auto h-8.5 w-8.5 rounded-full border border-[#e2e5dc] bg-white/95 text-[#1d2c26] shadow-sm transition-colors hover:bg-[#1d2c26] hover:text-white dark:border-[#2a3a32] dark:bg-[#192420]/95 dark:text-[#eef2ea] dark:hover:bg-[#d0ed98] dark:hover:text-[#14201b]"
            onClick={nextImage}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Image indicators */}
        <div className="absolute right-0 bottom-3 left-0 flex justify-center gap-1.5">
          {images.map((_, index) => (
            <button
              key={index}
              aria-label={`View image ${index + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                index === currentImageIndex
                  ? "w-5 bg-[#1d2c26] dark:bg-[#d0ed98]"
                  : "w-1.5 bg-[#1d2c26]/30 hover:bg-[#1d2c26]/60 dark:bg-white/35"
              }`}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentImageIndex(index);
              }}
            />
          ))}
        </div>

        {/* Wishlist button */}
        <Button
          variant="secondary"
          size="icon"
          disabled={isWishlistLoading}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute top-3 right-3 h-9 w-9 rounded-full border border-[#e2e5dc] bg-white/95 shadow-sm transition-colors hover:bg-white disabled:opacity-70 dark:border-[#2a3a32] dark:bg-[#192420]/95 dark:hover:bg-[#22302a] ${
            isWishlisted
              ? "text-rose-500"
              : "text-[#596154] hover:text-rose-500 dark:text-[#a5b2a6]"
          }`}
          onClick={handleToggleWishlist}
        >
          {isWishlistLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Heart className={`h-4 w-4 ${isWishlisted ? "fill-rose-500" : ""}`} />
          )}
        </Button>
      </div>

      {/* Content */}
      <CardContent className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div className="space-y-3">
          <div>
            <Link
              href={"/products/" + id}
              className="line-clamp-1 text-[15px] font-semibold tracking-tight text-[#192321] transition-colors hover:text-[#577941] dark:text-[#eef2ea] dark:hover:text-[#d0ed98]"
            >
              {title}
            </Link>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1 rounded-full bg-[#fafaf8] px-2 py-0.5 ring-1 ring-[#e2e5dc] dark:bg-[#22302a] dark:ring-[#2a3a32]">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span className="text-xs font-semibold text-[#192321] dark:text-[#eef2ea]">
                  {ratingsAverage}
                </span>
              </div>
              <span className="text-xs text-[#74796f] dark:text-[#98a69a]">
                ({ratingsQuantity} reviews)
              </span>
              {price > 500 && (
                <span className="ml-auto rounded-full bg-[#edf2e5] px-2 py-0.5 text-[11px] font-medium text-[#405637] dark:bg-[#24352d] dark:text-[#d0ed98]">
                  Free shipping
                </span>
              )}
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 pt-1">
            <span className="text-lg font-bold tracking-tight text-[#1d2c26] dark:text-[#d0ed98]">
              {formatPrice(price)}
            </span>
            {price + 200 > price && (
              <span className="text-xs text-[#838a82] line-through dark:text-[#7c8c7e]">
                {formatPrice(price + 200)}
              </span>
            )}
          </div>
        </div>
      </CardContent>

      {/* Footer */}
      <CardFooter className="mt-auto rounded-none border-0 bg-transparent p-4 pt-0 sm:p-5 sm:pt-0">
        <AddToCartBtn productId={id} />
      </CardFooter>
    </Card>
  );
}
