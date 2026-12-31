import { getSession } from "next-auth/react";
import { jwtDecode } from "jwt-decode";
import { Order } from "@/interfaces/OrderResponse";

type ShippingAddress = {
  details: string;
  phone: string;
  city: string;
};

type OrdersResponse = {
  session: {
    cancel_url: string;
    success_url: string;
    url: string;
  };
  status: string;
};

type CashOrderResponse = {
  status: string;
  message?: string;
  data?: Order;
};

class OrdersService {
  #baseURL = process.env.NEXT_PUBLIC_BASE_URL;

  async #resolveToken(token?: string): Promise<string> {
    if (token) return token;
    if (typeof window !== "undefined") {
      const session = await getSession();
      return session?.user?.token ?? "";
    }
    return "";
  }

  #getAppOrigin(): string {
    if (typeof window !== "undefined") {
      return window.location.origin;
    }
    if (process.env.NEXTAUTH_URL) {
      return process.env.NEXTAUTH_URL.replace(/\/$/, "");
    }
    if (process.env.VERCEL_URL) {
      return `https://${process.env.VERCEL_URL}`;
    }
    return "http://localhost:3000";
  }

  async createOrder(
    cartId: string,
    shippingAddress: ShippingAddress,
    token?: string,
  ): Promise<OrdersResponse> {
    const authToken = await this.#resolveToken(token);
    const origin = encodeURIComponent(this.#getAppOrigin());
    const response = await fetch(
      this.#baseURL +
        "/api/v1/orders/checkout-session/" +
        cartId +
        "?url=" +
        origin,
      {
        headers: {
          token: authToken,
          "content-type": "application/json",
        },
        method: "post",
        body: JSON.stringify({
          shippingAddress,
        }),
      },
    );

    const orderResponse = await response.json();
    return orderResponse;
  }

  async createCashOrder(
    cartId: string,
    shippingAddress: ShippingAddress,
    token?: string,
  ): Promise<CashOrderResponse> {
    const authToken = await this.#resolveToken(token);
    const response = await fetch(this.#baseURL + "/api/v1/orders/" + cartId, {
      headers: {
        token: authToken,
        "content-type": "application/json",
      },
      method: "post",
      body: JSON.stringify({
        shippingAddress,
      }),
    });

    const cashOrderResponse: CashOrderResponse = await response.json();
    return cashOrderResponse;
  }

  async getUserOrders(token?: string): Promise<Order[]> {
    const authToken = await this.#resolveToken(token);
    if (!authToken) return [];

    try {
      const user = jwtDecode<{ id: string; name: string; role: string }>(
        authToken,
      );
      if (!user?.id) return [];

      const response = await fetch(
        this.#baseURL + "/api/v1/orders/user/" + user.id,
        { cache: "no-store" },
      );
      if (!response.ok) return [];

      const ordersResponse = await response.json();
      return Array.isArray(ordersResponse) ? ordersResponse : [];
    } catch {
      return [];
    }
  }
}

export const ordersService = new OrdersService();
