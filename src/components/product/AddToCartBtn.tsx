

"use client";

import React, { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { Loader2, ShoppingCart } from "lucide-react";
import { cartService } from "@/services/CartService";
import { toast } from "@/components/ui/toast";
import { useStoreCounters } from "@/contexts/StoreCountersContext";

export default function AddToCartBtn({
  productId,
  quantity = 1,
}: {
  productId: string;
  quantity?: number;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const { status } = useSession();
  const router = useRouter();
  const { setCartCount } = useStoreCounters();

  async function addProductToCart() {
    if (status !== "authenticated") {
      toast.add({
        title: "Sign in required",
        description: "Please sign in to add items to your cart.",
        type: "info",
      });
      router.push("/auth/signin");
      return;
    }

    setIsLoading(true);
    try {
      let response = await cartService.addProductToCart(productId);

      if (quantity > 1 && response?.data?.products) {
        const addedItem = response.data.products.find(
          (item) =>
            (typeof item.product === "string"
              ? item.product
              : item.product?._id || item.product?.id) === productId,
        );
        const currentQty = addedItem?.count ?? 1;
        response = await cartService.updateCartProductQuantity(
          productId,
          currentQty + (quantity - 1),
        );
      }

      if (typeof response?.numOfCartItems === "number") {
        setCartCount(response.numOfCartItems);
      }

      toast.add({
        title: "Success",
        description:
          quantity > 1
            ? `Added ${quantity} items to your cart.`
            : response.message || "Product added to your cart.",
        type: "success",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Button
      onClick={addProductToCart}
      disabled={isLoading}
      className="h-11 w-full shrink rounded-full bg-[#1d2c26] text-sm font-semibold text-white transition-all hover:bg-[#364e40] focus-visible:ring-[#577941]/40 active:scale-[0.99] disabled:opacity-70 dark:bg-[#d0ed98] dark:text-[#14201b] dark:hover:bg-[#e2f7bb]"
    >
      {isLoading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#d0ed98] dark:text-[#14201b]" />
          Adding...
        </>
      ) : (
        <>
          <ShoppingCart className="mr-2 h-4 w-4 text-[#d0ed98] dark:text-[#14201b]" />
          Add to Cart
        </>
      )}
    </Button>
  );
}