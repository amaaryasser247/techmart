import { getSession } from "next-auth/react";
import {
  WishlistMutationResponse,
  WishlistResponse,
} from "@/interfaces/WishlistResponse";

class WishlistService {
  #baseURL = process.env.NEXT_PUBLIC_BASE_URL;

  async #resolveToken(token?: string): Promise<string> {
    if (token) return token;
    if (typeof window !== "undefined") {
      const session = await getSession();
      return session?.user?.token ?? "";
    }
    return "";
  }

  async addProductToWishlist(
    productId: string,
    token?: string,
  ): Promise<WishlistMutationResponse> {
    const authToken = await this.#resolveToken(token);
    const response = await fetch(`${this.#baseURL}/api/v1/wishlist`, {
      method: "POST",
      headers: {
        token: authToken,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        productId,
      }),
    });

    const wishlistResponse: WishlistMutationResponse = await response.json();
    return wishlistResponse;
  }

  async removeProductFromWishlist(
    productId: string,
    token?: string,
  ): Promise<WishlistMutationResponse> {
    const authToken = await this.#resolveToken(token);
    const response = await fetch(
      `${this.#baseURL}/api/v1/wishlist/${productId}`,
      {
        method: "DELETE",
        headers: {
          token: authToken,
        },
      },
    );

    const wishlistResponse: WishlistMutationResponse = await response.json();
    return wishlistResponse;
  }

  async getUserWishlist(token?: string): Promise<WishlistResponse> {
    const authToken = await this.#resolveToken(token);
    const response = await fetch(`${this.#baseURL}/api/v1/wishlist`, {
      headers: {
        token: authToken,
      },
      cache: "no-store",
    });

    const wishlistResponse: WishlistResponse = await response.json();
    return wishlistResponse;
  }
}

export const wishlistService = new WishlistService();
