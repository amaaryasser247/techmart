"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useSession } from "next-auth/react";
import { cartService } from "@/services/CartService";
import { wishlistService } from "@/services/WishlistService";

interface StoreCountersContextValue {
  cartCount: number;
  wishlistCount: number;
  wishlistIds: Set<string>;
  setCartCount: (count: number) => void;
  setWishlistCount: (count: number) => void;
  syncWishlistIds: (ids: string[]) => void;
  refreshCounts: () => Promise<void>;
}

const EMPTY_SET = new Set<string>();

const StoreCountersContext = createContext<StoreCountersContextValue | null>(
  null,
);

export function StoreCountersProvider({ children }: { children: ReactNode }) {
  const { data: session, status } = useSession();
  const userToken = session?.user?.token;
  const [cartCount, setCartCount] = useState(0);
  const [wishlistIds, setWishlistIds] = useState<Set<string>>(EMPTY_SET);
  const [wishlistCount, setWishlistCount] = useState(0);

  const syncWishlistIds = useCallback((ids: string[]) => {
    const next = new Set(ids);
    setWishlistIds(next);
    setWishlistCount(next.size);
  }, []);

  const refreshCounts = useCallback(async () => {
    if (!userToken) {
      setCartCount(0);
      setWishlistIds(EMPTY_SET);
      setWishlistCount(0);
      return;
    }

    const [cartResult, wishlistResult] = await Promise.allSettled([
      cartService.getUserCart(userToken),
      wishlistService.getUserWishlist(userToken),
    ]);

    if (cartResult.status === "fulfilled") {
      setCartCount(cartResult.value?.numOfCartItems ?? 0);
    } else {
      setCartCount(0);
    }

    if (wishlistResult.status === "fulfilled") {
      const data = Array.isArray(wishlistResult.value?.data)
        ? wishlistResult.value.data
        : [];
      const ids = data.map((item) => item._id || item.id);
      setWishlistIds(new Set(ids));
      setWishlistCount(wishlistResult.value?.count ?? ids.length);
    } else {
      setWishlistIds(EMPTY_SET);
      setWishlistCount(0);
    }
  }, [userToken]);

  useEffect(() => {
    if (status !== "authenticated" || !userToken) return;
    let active = true;

    void Promise.allSettled([
      cartService.getUserCart(userToken),
      wishlistService.getUserWishlist(userToken),
    ]).then(([cartResult, wishlistResult]) => {
      if (!active) return;

      if (cartResult.status === "fulfilled") {
        setCartCount(cartResult.value?.numOfCartItems ?? 0);
      } else {
        setCartCount(0);
      }

      if (wishlistResult.status === "fulfilled") {
        const data = Array.isArray(wishlistResult.value?.data)
          ? wishlistResult.value.data
          : [];
        const ids = data.map((item) => item._id || item.id);
        setWishlistIds(new Set(ids));
        setWishlistCount(wishlistResult.value?.count ?? ids.length);
      } else {
        setWishlistIds(EMPTY_SET);
        setWishlistCount(0);
      }
    });

    return () => {
      active = false;
    };
  }, [status, userToken]);

  const isAuthenticated = status === "authenticated" && Boolean(userToken);

  return (
    <StoreCountersContext.Provider
      value={{
        cartCount: isAuthenticated ? cartCount : 0,
        wishlistCount: isAuthenticated ? wishlistCount : 0,
        wishlistIds: isAuthenticated ? wishlistIds : EMPTY_SET,
        setCartCount,
        setWishlistCount,
        syncWishlistIds,
        refreshCounts,
      }}
    >
      {children}
    </StoreCountersContext.Provider>
  );
}

export function useStoreCounters() {
  const context = useContext(StoreCountersContext);
  if (!context) {
    throw new Error(
      "useStoreCounters must be used within a StoreCountersProvider",
    );
  }
  return context;
}
