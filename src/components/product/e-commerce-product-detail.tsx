"use client";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import RenderStars from "../ui/render-stars";
import { motion } from "framer-motion";
import { Product } from "@/interfaces/Product";
import { wishlistService } from "@/services/WishlistService";
import { toast } from "@/components/ui/toast";
import { useStoreCounters } from "@/contexts/StoreCountersContext";
import { Loader2, Minus, Plus } from "lucide-react";
import AddToCartBtn from "./AddToCartBtn";
import { ProductCard } from "./ProductCard";
import ProductReviews from "./ProductReviews";

const HeartIcon = ({ filled = false, className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth={filled ? "0" : "1.5"}
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
    />
  </svg>
);

const ArrowRightIcon = ({ className = "w-5 h-5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path
      fillRule="evenodd"
      d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z"
      clipRule="evenodd"
    />
  </svg>
);

const ArrowLeftIcon = ({ className = "w-5 h-5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path
      fillRule="evenodd"
      d="M11.03 3.97a.75.75 0 010 1.06l-6.22 6.22H21a.75.75 0 010 1.5H4.81l6.22 6.22a.75.75 0 11-1.06 1.06l-7.5-7.5a.75.75 0 010-1.06l7.5-7.5a.75.75 0 011.06 0z"
      clipRule="evenodd"
    />
  </svg>
);

// --- Main Component ---
export default function ProductDetail({
  product,
  relatedProducts = [],
}: {
  product: Product;
  relatedProducts?: Product[];
}) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const maxQuantity = Math.max(1, product.quantity || 1);
  const { status } = useSession();
  const router = useRouter();
  const { wishlistIds, syncWishlistIds } = useStoreCounters();
  const isWishlisted = wishlistIds.has(product._id);
  const [isWishlistLoading, setIsWishlistLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("description");

  const handleToggleWishlist = async () => {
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
        const res = await wishlistService.addProductToWishlist(product._id);
        if (Array.isArray(res.data)) {
          syncWishlistIds(res.data);
        }
        toast.add({
          title: "Saved to wishlist",
          description: res.message,
          type: "success",
        });
      } else {
        const res = await wishlistService.removeProductFromWishlist(
          product._id,
        );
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

  // Handle image navigation
  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex(
      (prev) => (prev - 1 + product.images.length) % product.images.length,
    );
  };

  return (
    <main
      id="main-content"
      className="min-h-screen bg-[#fafaf8] px-4 py-8 font-sans text-[#192321] dark:bg-[#111916] dark:text-[#eef2ea] sm:px-6 sm:py-10 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#626b5f] dark:text-[#98a69a] sm:text-sm">
            <li>
              <Link
                href="/products"
                className="font-medium transition-colors hover:text-[#1d2c26] dark:hover:text-[#d0ed98]"
              >
                Products
              </Link>
            </li>
            <li aria-hidden="true" className="text-[#a5aea0] dark:text-[#4e6153]">/</li>
            <li>
              <Link
                href={`/categories/${product.category._id}`}
                className="transition-colors hover:text-[#1d2c26] dark:hover:text-[#d0ed98]"
              >
                {product.category.name}
              </Link>
            </li>
            <li aria-hidden="true" className="text-[#a5aea0] dark:text-[#4e6153]">/</li>
            <li>
              <Link
                href={`/subcategories/${product.subcategory[0]._id}`}
                className="transition-colors hover:text-[#1d2c26] dark:hover:text-[#d0ed98]"
              >
                {product.subcategory[0].name}
              </Link>
            </li>
            <li aria-hidden="true" className="text-[#a5aea0] dark:text-[#4e6153]">/</li>
            <li className="line-clamp-1 font-medium text-[#192321] dark:text-[#eef2ea]">
              {product.title}
            </li>
          </ol>
        </nav>

        <div className="animate-fade-up grid grid-cols-1 gap-8 rounded-[28px] border border-[#e2e5dc] bg-white p-5 shadow-[0_20px_50px_-30px_rgba(29,44,38,0.16)] dark:border-[#2a3a32] dark:bg-[#192420] sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
          {/* Product Gallery */}
          <div className="relative lg:col-span-5">
            {/* Main Image */}
            <div className="relative mb-4 aspect-square overflow-hidden rounded-2xl border border-[#e9ece4] bg-[#f3f6ee] dark:border-[#2a3a32] dark:bg-[#22302a]">
              <motion.img
                key={currentImageIndex}
                src={product.images[currentImageIndex]}
                alt={`${product.title} - View ${currentImageIndex + 1}`}
                className="h-full w-full object-cover"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />

              {/* Navigation buttons */}
              <button
                onClick={prevImage}
                className="absolute top-1/2 left-3.5 -translate-y-1/2 rounded-full border border-[#e2e5dc] bg-white/90 p-2.5 text-[#1d2c26] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#1d2c26] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#577941] focus:ring-offset-2 dark:border-[#2a3a32] dark:bg-[#192420]/90 dark:text-[#eef2ea] dark:hover:bg-[#d0ed98] dark:hover:text-[#14201b]"
                aria-label="Previous image"
              >
                <ArrowLeftIcon className="h-4 w-4" />
              </button>

              <button
                onClick={nextImage}
                className="absolute top-1/2 right-3.5 -translate-y-1/2 rounded-full border border-[#e2e5dc] bg-white/90 p-2.5 text-[#1d2c26] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#1d2c26] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#577941] focus:ring-offset-2 dark:border-[#2a3a32] dark:bg-[#192420]/90 dark:text-[#eef2ea] dark:hover:bg-[#d0ed98] dark:hover:text-[#14201b]"
                aria-label="Next image"
              >
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  aria-label={`View thumbnail ${idx + 1}`}
                  className={`aspect-square overflow-hidden rounded-xl bg-[#f3f6ee] transition-all dark:bg-[#22302a] ${
                    currentImageIndex === idx
                      ? "ring-2 ring-[#1d2c26] ring-offset-2 dark:ring-[#d0ed98] dark:ring-offset-[#192420]"
                      : "ring-1 ring-[#e2e5dc] opacity-75 hover:opacity-100 dark:ring-[#2a3a32]"
                  }`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              {/* Category eyebrow */}
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-[#edf2e5] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#405637] dark:bg-[#24352d] dark:text-[#d0ed98]">
                  {product.category.name}
                </span>
                {product.brand?.name && (
                  <span className="inline-flex items-center rounded-full border border-[#e2e5dc] bg-[#fafaf8] px-3 py-1 text-[11px] font-medium text-[#596154] dark:border-[#2a3a32] dark:bg-[#22302a] dark:text-[#b4c0b5]">
                    {product.brand.name}
                  </span>
                )}
              </div>

              <div className="mb-3 flex items-start justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-semibold tracking-[-0.03em] text-[#192321] dark:text-[#eef2ea] sm:text-3xl lg:text-4xl">
                    {product.title}
                  </h1>
                  <div className="mt-3 flex flex-wrap items-center gap-2.5">
                    <div className="flex items-center gap-0.5">
                      <RenderStars rating={product.ratingsAverage} />
                    </div>
                    <span className="text-sm font-medium text-[#192321] dark:text-[#eef2ea]">
                      {product.ratingsAverage}
                    </span>
                    <span className="text-sm text-[#74796f] dark:text-[#98a69a]">
                      ({product.ratingsQuantity} reviews)
                    </span>
                  </div>
                </div>
                <button
                  onClick={handleToggleWishlist}
                  disabled={isWishlistLoading}
                  className={`flex size-11 shrink-0 items-center justify-center rounded-full border transition-all disabled:opacity-70 ${
                    isWishlisted
                      ? "border-rose-200 bg-rose-50 text-rose-500 dark:border-rose-900 dark:bg-rose-950/50"
                      : "border-[#e2e5dc] bg-[#fafaf8] text-[#596154] hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500 dark:border-[#2a3a32] dark:bg-[#22302a] dark:text-[#a5b2a6]"
                  }`}
                  aria-label={
                    isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                  }
                >
                  {isWishlistLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <HeartIcon filled={isWishlisted} className="h-5 w-5" />
                  )}
                </button>
              </div>

              {/* Price & Stock */}
              <div className="mt-5 mb-7 flex flex-wrap items-center gap-3 rounded-2xl border border-[#e9ece4] bg-[#fafaf8] px-5 py-4 dark:border-[#2a3a32] dark:bg-[#141d19]">
                <span className="text-3xl font-bold tracking-tight text-[#1d2c26] dark:text-[#d0ed98]">
                  {formatPrice(product.price)}
                </span>
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                    product.quantity > 0
                      ? "bg-[#edf2e5] text-[#405637] dark:bg-[#24352d] dark:text-[#d0ed98]"
                      : "bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400"
                  }`}
                >
                  {product.quantity > 0 ? "In stock" : "Out of stock"}
                </span>
              </div>

              {/* Tabs */}
              <div className="mb-5 border-b border-[#e2e5dc] dark:border-[#2a3a32]">
                <nav
                  className="flex gap-6 sm:gap-8"
                  aria-label="Product information tabs"
                >
                  {["description", "details", "shipping"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`border-b-2 px-1 py-3.5 text-sm font-semibold transition-colors ${
                        activeTab === tab
                          ? "border-[#1d2c26] text-[#1d2c26] dark:border-[#d0ed98] dark:text-[#d0ed98]"
                          : "border-transparent text-[#74796f] hover:border-[#cdd7c1] hover:text-[#192321] dark:text-[#98a69a] dark:hover:text-[#eef2ea]"
                      }`}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Tab content */}
              <div className="mb-8 min-h-24 text-sm leading-7 text-[#596154] dark:text-[#b4c0b5]">
                {activeTab === "description" && (
                  <p>{product.description}</p>
                )}

                {activeTab === "details" && (
                  <div className="whitespace-pre-wrap">{product.description}</div>
                )}

                {activeTab === "shipping" && (
                  <div className="rounded-2xl bg-[#f3f6ee] p-4 text-sm leading-6 text-[#405637] dark:bg-[#24352d] dark:text-[#d0ed98]">
                    Fast standard delivery straight to your door. Free shipping
                    is available on qualifying orders, with easy tracking from
                    your Orders page.
                  </div>
                )}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="border-t border-[#e9ece4] pt-6 dark:border-[#2a3a32]">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                {/* Quantity Selector */}
                <div className="inline-flex h-11 w-fit items-center gap-1 rounded-full border border-[#d9dfd3] bg-[#fafaf8] p-1 dark:border-[#2a3a32] dark:bg-[#111916]">
                  <button
                    type="button"
                    disabled={quantity <= 1}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex size-9 items-center justify-center rounded-full text-[#1d2c26] transition-colors hover:bg-[#edf2e5] disabled:opacity-40 dark:text-[#eef2ea] dark:hover:bg-[#24352d]"
                  >
                    <Minus className="size-3.5" />
                  </button>
                  <span
                    aria-live="polite"
                    className="w-9 text-center text-sm font-semibold tabular-nums text-[#192321] dark:text-[#eef2ea]"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    disabled={quantity >= maxQuantity}
                    onClick={() =>
                      setQuantity((q) => Math.min(maxQuantity, q + 1))
                    }
                    aria-label="Increase quantity"
                    className="flex size-9 items-center justify-center rounded-full text-[#1d2c26] transition-colors hover:bg-[#edf2e5] disabled:opacity-40 dark:text-[#eef2ea] dark:hover:bg-[#24352d]"
                  >
                    <Plus className="size-3.5" />
                  </button>
                </div>

                <div className="flex-1 sm:max-w-xs">
                  <AddToCartBtn productId={product._id} quantity={quantity} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <ProductReviews
          productId={product._id}
          ratingsAverage={product.ratingsAverage}
          ratingsQuantity={product.ratingsQuantity}
        />

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section
            aria-labelledby="related-products-heading"
            className="mt-12"
          >
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-[#e2e5dc] pb-4 dark:border-[#2a3a32]">
              <div>
                <p className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#5c754b] dark:text-[#a8d46f]">
                  <span className="size-1.5 rounded-full bg-[#577941] dark:bg-[#d0ed98]" />
                  Similar picks
                </p>
                <h2
                  id="related-products-heading"
                  className="text-2xl font-semibold tracking-[-0.03em] text-[#192321] dark:text-[#eef2ea]"
                >
                  You may also like
                  <span className="text-[#63893d] dark:text-[#d0ed98]">.</span>
                </h2>
              </div>
              <Link
                href={`/categories/${product.category._id}`}
                className="text-xs font-semibold text-[#405637] underline-offset-4 hover:underline dark:text-[#d0ed98]"
              >
                View all in {product.category.name}
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id || item._id} {...item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
