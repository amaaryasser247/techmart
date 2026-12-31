import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { ordersService } from "@/services/OrdersService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Package,
  MapPin,
  CreditCard,
  CalendarDays,
  Truck,
  ShoppingBag,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";

export default async function Orders() {
  const session = await getServerSession(authOptions);
  const orders = await ordersService.getUserOrders(session?.user?.token);

  if (!orders?.length) {
    return (
      <main id="main-content" className="mx-auto max-w-2xl px-5 py-16 sm:py-24">
        <div className="animate-fade-up flex flex-col items-center justify-center rounded-[28px] border border-[#e2e5dc] bg-white px-6 py-16 text-center shadow-[0_18px_48px_-28px_rgba(29,44,38,0.18)] dark:border-[#2a3a32] dark:bg-[#192420] sm:px-10">
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#edf2e5] text-[#5c754b] ring-8 ring-[#f3f6ee] dark:bg-[#24352d] dark:text-[#d0ed98] dark:ring-[#1e2b25]">
            <ShoppingBag className="h-9 w-9" strokeWidth={1.5} />
          </div>

          <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[#192321] dark:text-[#eef2ea] sm:text-3xl">
            No orders yet
          </h2>
          <p className="mt-2.5 max-w-sm text-sm leading-6 text-[#596154] dark:text-[#a5b2a6]">
            Your orders will appear here once you make a purchase.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" className="mx-auto max-w-5xl px-5 py-10 sm:px-8 lg:px-12">
      {/* Header */}
      <header className="animate-fade-up mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#e2e5dc] pb-6 dark:border-[#2a3a32]">
        <div className="flex items-center gap-4">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-[#1d2c26] text-[#d0ed98] shadow-xs dark:bg-[#d0ed98] dark:text-[#14201b]">
            <Package className="h-6 w-6" />
          </div>

          <div>
            <p className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#5c754b] dark:text-[#a8d46f]">
              <span className="size-1.5 rounded-full bg-[#577941] dark:bg-[#d0ed98]" />
              Order history
            </p>
            <h1 className="text-3xl font-semibold tracking-[-0.04em] text-[#192321] dark:text-[#eef2ea]">
              My Orders<span className="text-[#63893d] dark:text-[#d0ed98]">.</span>
            </h1>
            <p className="mt-0.5 text-sm text-[#596154] dark:text-[#a5b2a6]">
              Track and manage your purchases
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#d9dfd3] bg-white px-4 py-1.5 text-xs font-semibold text-[#1d2c26] dark:border-[#2a3a32] dark:bg-[#192420] dark:text-[#d0ed98]">
          <ShoppingBag className="h-3.5 w-3.5 text-[#577941] dark:text-[#d0ed98]" />
          {orders.length} {orders.length === 1 ? "order" : "orders"} found
        </div>
      </header>

      {/* Orders */}
      <div className="space-y-6">
        {orders.map((order) => {
          const subtotal = order.cartItems.reduce(
            (total, item) => total + item.price * item.count,
            0,
          );

          return (
            <Card
              key={order._id}
              className="gap-0 overflow-hidden rounded-3xl border border-[#e2e5dc] bg-white py-0 ring-0 shadow-[0_12px_34px_-24px_rgba(29,44,38,0.2)] dark:border-[#2a3a32] dark:bg-[#192420]"
            >
              {/* Order Header */}
              <CardHeader className="border-b border-[#e9ece4] bg-[#f3f6ee] px-6 py-5 dark:border-[#2a3a32] dark:bg-[#1e2b25]">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <CardTitle className="text-base font-semibold tracking-tight text-[#1d2c26] dark:text-[#eef2ea]">
                      Order #{order.id}
                    </CardTitle>

                    <div className="mt-1.5 flex items-center gap-2 text-xs text-[#596154] dark:text-[#a5b2a6]">
                      <CalendarDays className="h-3.5 w-3.5 text-[#577941] dark:text-[#d0ed98]" />
                      {new Date(order.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Badge
                      className={
                        order.isPaid
                          ? "rounded-full bg-[#1d2c26] px-3 py-1 text-xs font-semibold text-[#d0ed98] hover:bg-[#1d2c26] dark:bg-[#d0ed98] dark:text-[#14201b]"
                          : "rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-400"
                      }
                    >
                      {order.isPaid ? "Paid" : "Unpaid"}
                    </Badge>

                    <Badge
                      className={
                        order.isDelivered
                          ? "rounded-full bg-[#edf2e5] px-3 py-1 text-xs font-semibold text-[#405637] ring-1 ring-[#b7d397] hover:bg-[#edf2e5] dark:bg-[#24352d] dark:text-[#d0ed98] dark:ring-[#3d5a46]"
                          : "rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200 hover:bg-amber-50 dark:bg-amber-950/40 dark:text-amber-300 dark:ring-amber-900"
                      }
                    >
                      {order.isDelivered ? "Delivered" : "Processing"}
                    </Badge>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6 p-6">
                {/* Products */}
                <section>
                  <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-[#5c754b] dark:text-[#a8d46f]">
                    Ordered Items
                  </h3>

                  <div className="space-y-3">
                    {order.cartItems.map((item) => (
                      <div
                        key={item.product._id}
                        className="flex items-center gap-4 rounded-2xl border border-[#e9ece4] bg-[#fafaf8] p-3 dark:border-[#2a3a32] dark:bg-[#141d19]"
                      >
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#e2e5dc] bg-[#f3f6ee] dark:border-[#2a3a32] dark:bg-[#22302a]">
                          <img
                            src={item.product.imageCover}
                            alt={item.product.title}
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <h4 className="line-clamp-2 text-sm font-semibold text-[#192321] dark:text-[#eef2ea]">
                            {item.product.title}
                          </h4>

                          <p className="mt-1 text-xs text-[#74796f] dark:text-[#98a69a]">
                            Quantity: {item.count}
                          </p>
                        </div>

                        <p className="shrink-0 text-sm font-bold text-[#1d2c26] dark:text-[#d0ed98]">
                          {formatPrice(item.price * item.count)}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                <Separator className="bg-[#e9ece4] dark:bg-[#2a3a32]" />

                {/* Shipping & Payment */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#e9ece4] bg-[#fafaf8] p-4 dark:border-[#2a3a32] dark:bg-[#141d19]">
                    <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-[#1d2c26] dark:text-[#eef2ea]">
                      <MapPin className="h-4 w-4 text-[#577941] dark:text-[#d0ed98]" />
                      Shipping Address
                    </div>

                    <p className="text-sm text-[#596154] dark:text-[#a5b2a6]">
                      {order.shippingAddress?.details}
                    </p>

                    <p className="mt-1 text-sm text-[#596154] dark:text-[#a5b2a6]">
                      {order.shippingAddress?.city}
                    </p>

                    <p className="mt-1 text-sm text-[#74796f] dark:text-[#98a69a]">
                      {order.shippingAddress?.phone}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#e9ece4] bg-[#fafaf8] p-4 dark:border-[#2a3a32] dark:bg-[#141d19]">
                    <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-[#1d2c26] dark:text-[#eef2ea]">
                      <CreditCard className="h-4 w-4 text-[#577941] dark:text-[#d0ed98]" />
                      Payment Information
                    </div>

                    <p className="text-sm text-[#596154] dark:text-[#a5b2a6]">
                      Method:{" "}
                      <span className="font-medium capitalize text-[#192321] dark:text-[#eef2ea]">
                        {order.paymentMethodType}
                      </span>
                    </p>

                    <p className="mt-1 text-sm text-[#596154] dark:text-[#a5b2a6]">
                      Payment status: {order.isPaid ? "Paid" : "Pending"}
                    </p>

                    {order.paidAt && (
                      <p className="mt-1 text-xs text-[#74796f] dark:text-[#98a69a]">
                        Paid on: {new Date(order.paidAt).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>

                <Separator className="bg-[#e9ece4] dark:bg-[#2a3a32]" />

                {/* Price Summary */}
                <div className="ml-auto max-w-sm space-y-2.5">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#596154] dark:text-[#a5b2a6]">Subtotal</span>
                    <span className="font-medium text-[#192321] dark:text-[#eef2ea]">
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-[#596154] dark:text-[#a5b2a6]">Shipping</span>
                    <span className="font-medium text-[#192321] dark:text-[#eef2ea]">
                      {formatPrice(order.shippingPrice)}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-[#596154] dark:text-[#a5b2a6]">Tax</span>
                    <span className="font-medium text-[#192321] dark:text-[#eef2ea]">
                      {formatPrice(order.taxPrice)}
                    </span>
                  </div>

                  <Separator className="bg-[#e9ece4] dark:bg-[#2a3a32]" />

                  <div className="flex items-baseline justify-between pt-1">
                    <span className="text-sm font-semibold text-[#192321] dark:text-[#eef2ea]">
                      Total
                    </span>
                    <span className="text-2xl font-bold tracking-tight text-[#1d2c26] dark:text-[#d0ed98]">
                      {formatPrice(order.totalOrderPrice)}
                    </span>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex flex-col justify-between gap-3 rounded-2xl bg-[#f3f6ee] px-4 py-3.5 dark:bg-[#1e2b25] sm:flex-row sm:items-center">
                  <div className="flex items-center gap-2.5 text-sm">
                    <Truck className="h-4 w-4 text-[#577941] dark:text-[#d0ed98]" />

                    <span className="font-medium text-[#405637] dark:text-[#d0ed98]">
                      {order.isDelivered
                        ? "Your order has been delivered."
                        : "Your order is being processed."}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </main>
  );
}
