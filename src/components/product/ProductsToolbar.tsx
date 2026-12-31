"use client";

import { useState } from "react";
import {
  Filter,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";

export type ProductSortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "rating"
  | "reviews"
  | "bestselling";

interface ProductsToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  brands: string[];
  activeBrand: string;
  onBrandChange: (brand: string) => void;
  minPrice: string;
  maxPrice: string;
  catalogMinPrice: number;
  catalogMaxPrice: number;
  onMinPriceChange: (value: string) => void;
  onMaxPriceChange: (value: string) => void;
  minRating: number;
  onMinRatingChange: (rating: number) => void;
  sortBy: ProductSortOption;
  onSortChange: (sort: ProductSortOption) => void;
  filteredCount: number;
  totalCount: number;
  hasActiveFilters: boolean;
  advancedFiltersCount: number;
  onResetFilters: () => void;
}

const ratingOptions = [
  { label: "Any", value: 0 },
  { label: "4★ & up", value: 4 },
  { label: "3★ & up", value: 3 },
];

export default function ProductsToolbar({
  searchQuery,
  onSearchChange,
  categories,
  activeCategory,
  onCategoryChange,
  brands,
  activeBrand,
  onBrandChange,
  minPrice,
  maxPrice,
  catalogMinPrice,
  catalogMaxPrice,
  onMinPriceChange,
  onMaxPriceChange,
  minRating,
  onMinRatingChange,
  sortBy,
  onSortChange,
  filteredCount,
  totalCount,
  hasActiveFilters,
  advancedFiltersCount,
  onResetFilters,
}: ProductsToolbarProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <div className="mb-8 space-y-3">
      <div className="rounded-2xl border border-[#e2e5dc] bg-white p-4 shadow-[0_6px_22px_-16px_rgba(29,44,38,0.12)] dark:border-[#2a3a32] dark:bg-[#192420]">
        {/* Primary Row: Search + Category Pills + Filters Toggle + Sort */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Live Search Input */}
          <div className="relative w-full lg:max-w-sm">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#74796f]"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search products, brands, categories..."
              aria-label="Search products"
              className="h-10.5 w-full rounded-full border border-[#d9dfd3] bg-[#fafaf8] pr-10 pl-10 text-sm text-[#192321] outline-none transition-colors placeholder:text-[#8c9286] focus:border-[#577941] focus:bg-white focus:ring-2 focus:ring-[#577941]/20 dark:border-[#2a3a32] dark:bg-[#111916] dark:text-[#eef2ea] dark:focus:border-[#a8d46f] dark:focus:bg-[#14201b]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-[#74796f] transition-colors hover:bg-[#edf2e5] hover:text-[#1d2c26] dark:hover:bg-[#24352d] dark:hover:text-[#d0ed98]"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          {/* Category Pills, Advanced Toggle & Sort */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 lg:justify-end">
            <div
              role="group"
              aria-label="Category filters"
              className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
            >
              {categories.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => onCategoryChange(category)}
                    aria-pressed={active}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? "bg-[#1d2c26] text-[#d0ed98] shadow-xs dark:bg-[#d0ed98] dark:text-[#14201b]"
                        : "border border-[#e2e5dc] bg-[#fafaf8] text-[#596154] hover:border-[#b9c6ad] hover:bg-[#edf2e5] hover:text-[#1d2c26] dark:border-[#2a3a32] dark:bg-[#111916] dark:text-[#a5b2a6] dark:hover:bg-[#22302a] dark:hover:text-[#eef2ea]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowAdvanced((prev) => !prev)}
                aria-expanded={showAdvanced}
                className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors ${
                  showAdvanced || advancedFiltersCount > 0
                    ? "border-[#1d2c26] bg-[#edf2e5] text-[#1d2c26] dark:border-[#d0ed98] dark:bg-[#24352d] dark:text-[#d0ed98]"
                    : "border-[#d9dfd3] bg-[#fafaf8] text-[#192321] hover:bg-[#edf2e5] dark:border-[#2a3a32] dark:bg-[#111916] dark:text-[#eef2ea] dark:hover:bg-[#22302a]"
                }`}
              >
                <Filter className="size-3.5" />
                Filters
                {advancedFiltersCount > 0 && (
                  <span className="inline-flex size-4.5 items-center justify-center rounded-full bg-[#1d2c26] text-[10px] font-bold text-[#d0ed98] dark:bg-[#d0ed98] dark:text-[#14201b]">
                    {advancedFiltersCount}
                  </span>
                )}
              </button>

              <div className="relative flex items-center">
                <SlidersHorizontal
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 size-3.5 text-[#596154] dark:text-[#a5b2a6]"
                />
                <select
                  aria-label="Sort products"
                  value={sortBy}
                  onChange={(e) =>
                    onSortChange(e.target.value as ProductSortOption)
                  }
                  className="h-9 rounded-full border border-[#d9dfd3] bg-[#fafaf8] pr-7 pl-8 text-xs font-semibold text-[#192321] outline-none transition-colors focus:border-[#577941] focus:ring-2 focus:ring-[#577941]/20 dark:border-[#2a3a32] dark:bg-[#111916] dark:text-[#eef2ea]"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="reviews">Most Reviewed</option>
                  <option value="bestselling">Best Selling</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Advanced Filters Drawer (Brand, Price Range, Min Rating) */}
        {showAdvanced && (
          <div className="mt-4 grid gap-4 border-t border-[#e9ece4] pt-4 dark:border-[#2a3a32] sm:grid-cols-2 lg:grid-cols-3">
            {/* Brand Filter */}
            <div className="space-y-1.5">
              <label
                htmlFor="brand-filter"
                className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#5c754b] dark:text-[#a8d46f]"
              >
                Brand
              </label>
              <select
                id="brand-filter"
                value={activeBrand}
                onChange={(e) => onBrandChange(e.target.value)}
                className="h-10 w-full rounded-xl border border-[#d9dfd3] bg-[#fafaf8] px-3 text-xs font-medium text-[#192321] outline-none transition-colors focus:border-[#577941] focus:ring-2 focus:ring-[#577941]/20 dark:border-[#2a3a32] dark:bg-[#111916] dark:text-[#eef2ea]"
              >
                {brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand === "All" ? "All Brands" : brand}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range Filter */}
            <div className="space-y-1.5">
              <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#5c754b] dark:text-[#a8d46f]">
                Price Range (EGP)
              </span>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={0}
                  inputMode="numeric"
                  aria-label="Minimum price in EGP"
                  placeholder={`Min (${catalogMinPrice})`}
                  value={minPrice}
                  onChange={(e) => onMinPriceChange(e.target.value)}
                  className="h-10 w-full rounded-xl border border-[#d9dfd3] bg-[#fafaf8] px-3 text-xs text-[#192321] outline-none placeholder:text-[#8c9286] focus:border-[#577941] focus:ring-2 focus:ring-[#577941]/20 dark:border-[#2a3a32] dark:bg-[#111916] dark:text-[#eef2ea]"
                />
                <span className="text-xs text-[#74796f]">–</span>
                <input
                  type="number"
                  min={0}
                  inputMode="numeric"
                  aria-label="Maximum price in EGP"
                  placeholder={`Max (${catalogMaxPrice})`}
                  value={maxPrice}
                  onChange={(e) => onMaxPriceChange(e.target.value)}
                  className="h-10 w-full rounded-xl border border-[#d9dfd3] bg-[#fafaf8] px-3 text-xs text-[#192321] outline-none placeholder:text-[#8c9286] focus:border-[#577941] focus:ring-2 focus:ring-[#577941]/20 dark:border-[#2a3a32] dark:bg-[#111916] dark:text-[#eef2ea]"
                />
              </div>
            </div>

            {/* Minimum Rating Filter */}
            <div className="space-y-1.5">
              <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#5c754b] dark:text-[#a8d46f]">
                Minimum Rating
              </span>
              <div
                role="group"
                aria-label="Minimum rating filter"
                className="flex items-center gap-1.5"
              >
                {ratingOptions.map((option) => {
                  const active = minRating === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => onMinRatingChange(option.value)}
                      aria-pressed={active}
                      className={`inline-flex h-10 flex-1 items-center justify-center gap-1 rounded-xl text-xs font-semibold transition-all ${
                        active
                          ? "bg-[#1d2c26] text-[#d0ed98] dark:bg-[#d0ed98] dark:text-[#14201b]"
                          : "border border-[#d9dfd3] bg-[#fafaf8] text-[#596154] hover:bg-[#edf2e5] hover:text-[#1d2c26] dark:border-[#2a3a32] dark:bg-[#111916] dark:text-[#a5b2a6] dark:hover:bg-[#22302a]"
                      }`}
                    >
                      {option.value > 0 && (
                        <Star className="size-3 fill-amber-400 text-amber-400" />
                      )}
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Live Filter Status Bar */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#596154] dark:text-[#a5b2a6]">
          <p>
            Showing{" "}
            <span className="font-semibold text-[#192321] dark:text-[#eef2ea]">
              {filteredCount}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-[#192321] dark:text-[#eef2ea]">
              {totalCount}
            </span>{" "}
            products
            {searchQuery.trim() && (
              <>
                {" "}
                for{" "}
                <span className="font-semibold text-[#1d2c26] dark:text-[#d0ed98]">
                  &ldquo;{searchQuery.trim()}&rdquo;
                </span>
              </>
            )}
          </p>

          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#d9dfd3] bg-white px-3 py-1 text-xs font-semibold text-[#1d2c26] transition-colors hover:bg-[#edf2e5] dark:border-[#2a3a32] dark:bg-[#192420] dark:text-[#d0ed98] dark:hover:bg-[#24352d]"
          >
            <RotateCcw className="size-3" />
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
