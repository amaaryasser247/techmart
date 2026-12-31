"use client";
import {
  ArrowRight,
  Loader2,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Truck,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/components/ui/toast";
import { formatPrice } from "@/lib/utils";
import { CartResponse } from "@/interfaces/CartResponse";
import CartProduct from "@/components/product/CartProduct";
import { cartService } from "@/services/CartService";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStoreCounters } from "@/contexts/StoreCountersContext";

const PROMO_CODES: Record<string, number> = {
  SAVE20: 0.2,
  TECH10: 0.1,
  WELCOME15: 0.15,
};

export default function InnerCart({ response }: { response: CartResponse }) {
  const [innerResponse, setInnerResponse] = useState<CartResponse>(response);
  const [isClearing, setIsClearing] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const { setCartCount } = useStoreCounters();

  const router = useRouter();

  function handleApplyPromo(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;

    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoInput("");
      toast.add({
        title: "Promo code applied",
        description: `${code} saved you ${Math.round(PROMO_CODES[code] * 100)}% off your order!`,
        type: "success",
      });
    } else {
      toast.add({
        title: "Invalid promo code",
        description: "Try SAVE20, TECH10, or WELCOME15.",
        type: "error",
      });
    }
  }

  async function removeItem(productId: string) {
    const response = await cartService.removeProductFromCart(productId);
    setInnerResponse(response);
    setCartCount(response?.numOfCartItems ?? 0);
  }

  async function clearCart() {
    setIsClearing(true);
    const response = await cartService.clearCart();
    setInnerResponse(response);
    setCartCount(0);
    setIsClearing(false);
  }

  async function updateProductCount(productId: string, count: number) {
    const response = await cartService.updateCartProductQuantity(
      productId,
      count,
    );

    setInnerResponse(response);
    setCartCount(response?.numOfCartItems ?? 0);
  }






  if (
    !innerResponse?.numOfCartItems ||
    !innerResponse?.data?.products?.length
  ) {
    return (
      <main id="main-content" className="mx-auto max-w-2xl px-5 py-16 sm:py-24">
        <Card className="animate-fade-up rounded-[28px] border border-[#e2e5dc] bg-white ring-0 shadow-[0_18px_48px_-28px_rgba(29,44,38,0.18)] dark:border-[#2a3a32] dark:bg-[#192420]">
          <CardContent className="flex flex-col items-center justify-center px-6 py-16 text-center sm:px-10">
            {/* Icon Badge */}
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#edf2e5] text-[#5c754b] ring-8 ring-[#f3f6ee] dark:bg-[#24352d] dark:text-[#d0ed98] dark:ring-[#1e2b25]">
              <ShoppingBag className="h-9 w-9" strokeWidth={1.5} />
            </div>

            {/* Heading & Copy */}
            <h1 className="text-2xl font-semibold tracking-[-0.03em] text-[#192321] dark:text-[#eef2ea] sm:text-3xl">
              Your cart is empty
            </h1>
            <p className="mt-2.5 max-w-sm text-sm leading-6 text-[#596154] dark:text-[#a5b2a6]">
              Looks like you haven’t added anything to your cart yet. Explore
              our latest arrivals and find something you’ll love.
            </p>

            {/* Primary Action */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={"/products"}
                className="inline-flex h-12 items-center gap-3 rounded-full bg-[#1d2c26] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#364e40] dark:bg-[#d0ed98] dark:text-[#14201b] dark:hover:bg-[#e2f7bb]"
              >
                Start Shopping
                <ArrowRight className="h-4 w-4 text-[#d0ed98] dark:text-[#14201b]" />
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main id="main-content" className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12">
      <div className="animate-fade-up mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#e2e5dc] pb-6 dark:border-[#2a3a32]">
        <div>
          <p className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#5c754b] dark:text-[#a8d46f]">
            <span className="size-1.5 rounded-full bg-[#577941] dark:bg-[#d0ed98]" />
            Your bag
          </p>
          <h1 className="text-3xl font-semibold tracking-[-0.04em] text-[#192321] dark:text-[#eef2ea] sm:text-4xl">
            Shopping Cart<span className="text-[#63893d] dark:text-[#d0ed98]">.</span>
          </h1>
          <p className="mt-1.5 text-sm text-[#596154] dark:text-[#a5b2a6]">
            {innerResponse.data.products.length}{" "}
            {innerResponse.data.products.length === 1 ? "item" : "items"} in your
            bag
          </p>
        </div>
        <Button
          variant="outline"
          disabled={isClearing}
          onClick={clearCart}
          className="h-10 rounded-full border-[#d9dfd3] bg-white px-5 text-xs font-semibold text-rose-600 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 dark:border-[#2a3a32] dark:bg-[#192420] dark:text-rose-400 dark:hover:bg-rose-950/40"
        >
          {isClearing && <Loader2 className="mr-1.5 size-3.5 animate-spin" />}
          Clear Cart
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Cart Items Column */}
        <div className="space-y-4 lg:col-span-2">
          {innerResponse.data.products.map((item) => (
            <CartProduct
              item={item}
              key={item._id}
              removeItem={removeItem}
              updateProductCount={updateProductCount}
            />
          ))}
        </div>

        {/* Order Summary Column */}
        <div>
          <Card className="sticky top-28 gap-0 rounded-3xl border border-[#e2e5dc] bg-white py-0 ring-0 shadow-[0_18px_40px_-28px_rgba(29,44,38,0.2)] dark:border-[#2a3a32] dark:bg-[#192420]">
            <CardHeader className="border-b border-[#e9ece4] px-6 py-5 dark:border-[#2a3a32]">
              <CardTitle className="text-lg font-semibold tracking-tight text-[#192321] dark:text-[#eef2ea]">
                Order Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5 p-6">
              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <Input
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (try SAVE20)"
                  className="h-11 rounded-xl border-[#d9dfd3] bg-[#fafaf8] px-3.5 text-sm placeholder:text-[#8c9286] focus-visible:border-[#577941] focus-visible:bg-white focus-visible:ring-[#577941]/20 dark:border-[#2a3a32] dark:bg-[#111916] dark:text-[#eef2ea]"
                />
                <Button
                  type="submit"
                  variant="secondary"
                  className="h-11 rounded-xl border border-[#d9dfd3] bg-[#edf2e5] px-4 text-sm font-semibold text-[#1d2c26] hover:bg-[#e1ead4] dark:border-[#2a3a32] dark:bg-[#24352d] dark:text-[#d0ed98] dark:hover:bg-[#2d4238]"
                >
                  Apply
                </Button>
              </form>

              {appliedPromo && (
                <div className="flex items-center justify-between rounded-xl border border-[#b7d397] bg-[#f0f5e8] px-3.5 py-2 text-xs font-semibold text-[#1d2c26] dark:border-[#324a3c] dark:bg-[#24352d] dark:text-[#d0ed98]">
                  <span className="inline-flex items-center gap-1.5">
                    <Tag className="size-3.5 text-[#577941] dark:text-[#d0ed98]" />
                    {appliedPromo} ({Math.round(PROMO_CODES[appliedPromo] * 100)}% off)
                  </span>
                  <button
                    type="button"
                    onClick={() => setAppliedPromo(null)}
                    aria-label="Remove promo code"
                    className="rounded-full p-0.5 hover:bg-black/10 dark:hover:bg-white/10"
                  >
                    <X className="size-3.5" />
                  </button>
                </div>
              )}

              <Separator className="bg-[#e9ece4] dark:bg-[#2a3a32]" />

              {/* Cost Breakdown */}
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#596154] dark:text-[#a5b2a6]">Subtotal</span>
                  <span className="font-medium text-[#192321] dark:text-[#eef2ea]">
                    {formatPrice(innerResponse.data.totalCartPrice)}
                  </span>
                </div>
                {appliedPromo && (
                  <div className="flex justify-between text-emerald-700 dark:text-[#d0ed98]">
                    <span>Discount ({appliedPromo})</span>
                    <span className="font-semibold">
                      -
                      {formatPrice(
                        innerResponse.data.totalCartPrice *
                          PROMO_CODES[appliedPromo],
                      )}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#596154] dark:text-[#a5b2a6]">Shipping</span>
                  <span className="rounded-full bg-[#edf2e5] px-2.5 py-0.5 text-xs font-semibold text-[#405637] dark:bg-[#24352d] dark:text-[#d0ed98]">
                    Free
                  </span>
                </div>
              </div>

              <Separator className="bg-[#e9ece4] dark:bg-[#2a3a32]" />

              <div className="flex items-baseline justify-between">
                <span className="text-base font-semibold text-[#192321] dark:text-[#eef2ea]">
                  Total
                </span>
                <span className="text-2xl font-bold tracking-tight text-[#1d2c26] dark:text-[#d0ed98]">
                  {formatPrice(
                    appliedPromo
                      ? innerResponse.data.totalCartPrice *
                          (1 - PROMO_CODES[appliedPromo])
                      : innerResponse.data.totalCartPrice,
                  )}
                </span>
              </div>
            </CardContent>
            <CardFooter className="flex-col gap-4 rounded-b-3xl border-t border-[#e9ece4] bg-[#fafaf8] p-6 dark:border-[#2a3a32] dark:bg-[#141d19]">
              <Button
                onClick={() => router.push("/address/" + response.cartId)}
                className="group h-12 w-full rounded-full bg-[#1d2c26] text-sm font-semibold text-white transition-all hover:bg-[#364e40] dark:bg-[#d0ed98] dark:text-[#14201b] dark:hover:bg-[#e2f7bb]"
                size="lg"
              >
                Proceed to Checkout
                <ArrowRight className="ml-2 h-4 w-4 text-[#d0ed98] transition-transform group-hover:translate-x-0.5 dark:text-[#14201b]" />
              </Button>
              <p className="text-center text-xs text-[#74796f] dark:text-[#98a69a]">
                Free standard shipping on orders over EGP 500
              </p>

              {/* Trust Badges */}
              <div className="grid w-full grid-cols-3 gap-2 border-t border-[#e9ece4] pt-4 dark:border-[#2a3a32]">
                <div className="flex flex-col items-center gap-1 text-center">
                  <ShieldCheck className="size-4 text-[#577941] dark:text-[#d0ed98]" />
                  <span className="text-[10px] font-medium text-[#596154] dark:text-[#a5b2a6]">
                    Secure Pay
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1 text-center">
                  <Truck className="size-4 text-[#577941] dark:text-[#d0ed98]" />
                  <span className="text-[10px] font-medium text-[#596154] dark:text-[#a5b2a6]">
                    Fast Delivery
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1 text-center">
                  <RotateCcw className="size-4 text-[#577941] dark:text-[#d0ed98]" />
                  <span className="text-[10px] font-medium text-[#596154] dark:text-[#a5b2a6]">
                    Easy Returns
                  </span>
                </div>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </main>
  );
}
