import { CartResponse } from "@/interfaces/CartResponse";
import { getSession } from "next-auth/react";

class CartService {
  #baseURL = process.env.NEXT_PUBLIC_BASE_URL;

  async #resolveToken(token?: string): Promise<string> {
    if (token) return token;
    if (typeof window !== "undefined") {
      const session = await getSession();
      return session?.user?.token ?? "";
    }
    return "";
  }

  async addProductToCart(
    productId: string,
    token?: string,
  ): Promise<CartResponse> {
    const authToken = await this.#resolveToken(token);
    const response = await fetch(this.#baseURL + "/api/v2/cart", {
      method: "post",
      headers: {
        token: authToken,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        productId,
      }),
    });

    const cartResponse = await response.json();
    return cartResponse;
  }

  async getUserCart(token?: string): Promise<CartResponse> {
    const authToken = await this.#resolveToken(token);
    const response = await fetch(this.#baseURL + "/api/v2/cart", {
      headers: {
        token: authToken,
      },
      cache: "no-store",
    });

    const cartResponse = await response.json();
    return cartResponse;
  }

  async removeProductFromCart(
    productId: string,
    token?: string,
  ): Promise<CartResponse> {
    const authToken = await this.#resolveToken(token);
    const response = await fetch(this.#baseURL + "/api/v2/cart/" + productId, {
      method: "delete",
      headers: {
        token: authToken,
      },
    });

    const cartResponse = await response.json();
    return cartResponse;
  }

  async clearCart(token?: string): Promise<CartResponse> {
    const authToken = await this.#resolveToken(token);
    const response = await fetch(this.#baseURL + "/api/v2/cart", {
      headers: {
        token: authToken,
      },
      method: "delete",
    });

    const cartResponse = await response.json();
    return cartResponse;
  }

  async updateCartProductQuantity(
    productId: string,
    count: number,
    token?: string,
  ): Promise<CartResponse> {
    const authToken = await this.#resolveToken(token);
    const response = await fetch(this.#baseURL + "/api/v2/cart/" + productId, {
      headers: {
        token: authToken,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        count,
      }),
      method: "put",
    });

    const cartResponse = await response.json();
    return cartResponse;
  }
}

export const cartService = new CartService();
