"use client";

import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Building2,
  Check,
  CreditCard,
  Loader2,
  MapPin,
  Pencil,
  Phone,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type SubmitEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { useStoreCounters } from "@/contexts/StoreCountersContext";
import { ordersService } from "@/services/OrdersService";

const fieldStyle =
  "w-full rounded-xl border border-[#d7ded3] bg-white py-3 pr-4 pl-11 text-base text-[#192321] outline-none transition-colors placeholder:text-[#838a82] focus:border-[#63893d] focus:ring-3 focus:ring-[#63893d]/15 dark:border-[#2a3a32] dark:bg-[#192420] dark:text-[#eef2ea] dark:focus:border-[#a8d46f] sm:text-sm";
const iconStyle =
  "pointer-events-none absolute top-4 left-4 size-4 text-[#64755e] dark:text-[#98a69a]";
const buttonStyle =
  "h-12 gap-2 rounded-full bg-[#1d2c26] px-4 text-white hover:bg-[#364e40] focus-visible:ring-[#63893d]/40 dark:bg-[#d0ed98] dark:text-[#14201b] dark:hover:bg-[#e2f7bb] sm:gap-4 sm:px-6";

type PaymentMethod = "card" | "cash";

export default function ShippingAddressForm({ cartId }: { cartId: string }) {
  const router = useRouter();
  const { setCartCount } = useStoreCounters();

  const [address, setAddress] = useState({ city: "", phone: "", details: "" });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [reviewing, setReviewing] = useState(false);
  const current = reviewing ? 2 : 1;
  const heading = useRef<HTMLHeadingElement>(null);
  const [isOrdering, setIsOrdering] = useState(false);

  function reviewAddress(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setAddress({
      city: String(data.get("city")).trim(),
      phone: String(data.get("phone")).trim(),
      details: String(data.get("details")).trim(),
    });
    setReviewing(true);
    heading.current?.focus();
  }

  async function placeOrder() {
    setIsOrdering(true);
    try {
      if (paymentMethod === "cash") {
        const response = await ordersService.createCashOrder(cartId, address);

        if (response.status === "success") {
          setCartCount(0);
          toast.add({
            title: "Order placed!",
            description:
              "Your Cash on Delivery order has been confirmed successfully.",
            type: "success",
          });
          router.push("/allorders");
          return;
        }

        toast.add({
          title: "Order failed",
          description:
            response.message || "Could not place your order. Please try again.",
          type: "error",
        });
        return;
      }

      const response = await ordersService.createOrder(cartId, address);
      if (response?.session?.url) {
        location.href = response.session.url;
        return;
      }

      toast.add({
        title: "Checkout unavailable",
        description: "Could not start online checkout. Please try again.",
        type: "error",
      });
    } catch {
      toast.add({
        title: "Error",
        description: "Something went wrong while placing your order.",
        type: "error",
      });
    } finally {
      setIsOrdering(false);
    }
  }

  return (
    <section className="mx-auto w-full min-w-0 max-w-xl">
      <ol
        aria-label="Checkout progress"
        className="flex items-center text-xs font-medium sm:text-sm"
      >
        {["Cart", "Shipping", "Review"].map((step, index) => {
          return (
            <li
              key={step}
              aria-current={index === current ? "step" : undefined}
              className="flex items-center gap-1.5 text-[#677163] aria-current:font-semibold aria-current:text-[#1d2c26] dark:text-[#98a69a] dark:aria-current:text-[#eef2ea] sm:gap-2"
            >
              {index > 0 && (
                <span className="ml-2 h-px w-4 bg-[#d7ded3] dark:bg-[#2a3a32] sm:mx-3 sm:w-12" />
              )}
              <span
                className={`grid size-6 place-items-center rounded-full text-xs font-semibold ${
                  index < current
                    ? "bg-[#d1f391] text-[#1d2c26]"
                    : index === current
                      ? "bg-[#1d2c26] text-white dark:bg-[#d0ed98] dark:text-[#14201b]"
                      : "border border-[#d7ded3] dark:border-[#2a3a32]"
                }`}
              >
                {index < current ? (
                  <Check size={14} strokeWidth={2.5} />
                ) : (
                  index + 1
                )}
              </span>
              {step}
            </li>
          );
        })}
      </ol>

      <h1
        ref={heading}
        tabIndex={-1}
        aria-live="polite"
        className="mt-7 text-[clamp(1.875rem,10vw,2.25rem)] leading-tight font-semibold tracking-[-0.055em] outline-none sm:text-5xl"
      >
        {reviewing ? "Review & pay" : "Shipping address"}
        <span className="text-[#63893d] dark:text-[#d0ed98]">.</span>
      </h1>
      <p className="mt-2 mb-6 text-sm text-[#626b5f] dark:text-[#a5b2a6] sm:text-base">
        {reviewing
          ? "Confirm your delivery address and choose how you'd like to pay."
          : "Where should we deliver your order?"}
      </p>

      {reviewing ? (
        <div className="space-y-6">
          {/* Address Summary */}
          <div className="rounded-2xl border border-[#e2e5dc] bg-[#f3f6ee] p-6 text-sm dark:border-[#2a3a32] dark:bg-[#192420]">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#5c754b] dark:text-[#a8d46f]">
                Delivery details
              </span>
              <button
                type="button"
                onClick={() => setReviewing(false)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#d7ded3] bg-white px-3 py-1 text-xs font-semibold text-[#1d2c26] transition-colors hover:bg-[#edf2e5] dark:border-[#2a3a32] dark:bg-[#111916] dark:text-[#d0ed98] dark:hover:bg-[#24352d]"
              >
                <Pencil className="size-3" />
                Edit
              </button>
            </div>
            <dl className="space-y-4">
              <div>
                <dt className="font-semibold text-[#192321] dark:text-[#eef2ea]">
                  Shipping address
                </dt>
                <dd className="mt-1 whitespace-pre-line wrap-anywhere text-[#596154] dark:text-[#b4c0b5]">
                  {address.details}
                </dd>
                <dd className="wrap-anywhere text-[#596154] dark:text-[#b4c0b5]">
                  {address.city}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#192321] dark:text-[#eef2ea]">
                  Phone number
                </dt>
                <dd className="mt-1 text-[#596154] dark:text-[#b4c0b5]">
                  {address.phone}
                </dd>
              </div>
            </dl>
          </div>

          {/* Payment Method Selection */}
          <fieldset className="space-y-3">
            <legend className="text-sm font-semibold text-[#192321] dark:text-[#eef2ea]">
              Payment method
            </legend>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                role="radio"
                aria-checked={paymentMethod === "card"}
                onClick={() => setPaymentMethod("card")}
                className={`flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-all ${
                  paymentMethod === "card"
                    ? "border-[#1d2c26] bg-[#edf2e5] ring-2 ring-[#1d2c26]/15 dark:border-[#d0ed98] dark:bg-[#24352d]"
                    : "border-[#d7ded3] bg-white hover:border-[#b9c6ad] dark:border-[#2a3a32] dark:bg-[#192420]"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-[#1d2c26] text-[#d0ed98] dark:bg-[#d0ed98] dark:text-[#14201b]">
                    <CreditCard className="size-4.5" />
                  </span>
                  <span
                    className={`flex size-5 items-center justify-center rounded-full border ${
                      paymentMethod === "card"
                        ? "border-[#1d2c26] bg-[#1d2c26] text-[#d0ed98] dark:border-[#d0ed98] dark:bg-[#d0ed98] dark:text-[#14201b]"
                        : "border-[#c6cfc0] dark:border-[#3a4b41]"
                    }`}
                  >
                    {paymentMethod === "card" && (
                      <Check className="size-3" strokeWidth={3} />
                    )}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#192321] dark:text-[#eef2ea]">
                    Pay Online (Card)
                  </p>
                  <p className="mt-0.5 text-xs text-[#596154] dark:text-[#a5b2a6]">
                    Secure Visa / Mastercard checkout
                  </p>
                </div>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={paymentMethod === "cash"}
                onClick={() => setPaymentMethod("cash")}
                className={`flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-all ${
                  paymentMethod === "cash"
                    ? "border-[#1d2c26] bg-[#edf2e5] ring-2 ring-[#1d2c26]/15 dark:border-[#d0ed98] dark:bg-[#24352d]"
                    : "border-[#d7ded3] bg-white hover:border-[#b9c6ad] dark:border-[#2a3a32] dark:bg-[#192420]"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-[#1d2c26] text-[#d0ed98] dark:bg-[#d0ed98] dark:text-[#14201b]">
                    <Banknote className="size-4.5" />
                  </span>
                  <span
                    className={`flex size-5 items-center justify-center rounded-full border ${
                      paymentMethod === "cash"
                        ? "border-[#1d2c26] bg-[#1d2c26] text-[#d0ed98] dark:border-[#d0ed98] dark:bg-[#d0ed98] dark:text-[#14201b]"
                        : "border-[#c6cfc0] dark:border-[#3a4b41]"
                    }`}
                  >
                    {paymentMethod === "cash" && (
                      <Check className="size-3" strokeWidth={3} />
                    )}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#192321] dark:text-[#eef2ea]">
                    Cash on Delivery
                  </p>
                  <p className="mt-0.5 text-xs text-[#596154] dark:text-[#a5b2a6]">
                    Pay in cash when your order arrives
                  </p>
                </div>
              </button>
            </div>
          </fieldset>
        </div>
      ) : (
        <form
          id="shipping"
          method="post"
          onSubmit={reviewAddress}
          className="space-y-5"
        >
          <label className="block text-sm font-medium">
            Phone number
            <span className="relative mt-2 block font-normal">
              <Phone className={iconStyle} />
              <Input
                className={`h-12 ${fieldStyle}`}
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="010 1234 5678"
                defaultValue={address.phone}
                pattern="\+?(?:[0-9][ \-]?){6,14}[0-9]"
                title="Enter 7 to 15 digits, with optional spaces, hyphens or a leading +."
                required
              />
            </span>
          </label>
          <label className="block text-sm font-medium">
            City
            <span className="relative mt-2 block font-normal">
              <Building2 className={iconStyle} />
              <Input
                className={`h-12 ${fieldStyle}`}
                name="city"
                autoComplete="address-level2"
                placeholder="e.g. Cairo"
                defaultValue={address.city}
                pattern=".*\S.*"
                title="Enter your city."
                required
              />
            </span>
          </label>
          <label className="block text-sm font-medium">
            Address details
            <span className="relative mt-2 block font-normal">
              <MapPin className={iconStyle} />
              <textarea
                className={`block min-h-24 resize-y ${fieldStyle}`}
                name="details"
                autoComplete="street-address"
                placeholder="Street name, building number, floor, and apartment"
                defaultValue={address.details}
                onChange={({ currentTarget }) =>
                  currentTarget.setCustomValidity(
                    currentTarget.value.trim()
                      ? ""
                      : "Enter your street address.",
                  )
                }
                required
              />
            </span>
          </label>
        </form>
      )}
      <div className="mt-6 flex items-center justify-between gap-3 max-[350px]:flex-col-reverse">
        <Link
          href="/cart"
          className="flex items-center gap-2 text-sm font-medium hover:text-[#63893d] dark:hover:text-[#d0ed98]"
        >
          <ArrowLeft size={16} /> Back to cart
        </Link>
        {reviewing ? (
          <Button
            key="place-order"
            type="button"
            className={buttonStyle}
            onClick={placeOrder}
            disabled={isOrdering}
          >
            {isOrdering && <Loader2 className="size-4 animate-spin" />}
            {paymentMethod === "cash"
              ? "Confirm Cash Order"
              : "Proceed to Online Payment"}
          </Button>
        ) : (
          <Button type="submit" form="shipping" className={buttonStyle}>
            Review address{" "}
            <ArrowRight className="text-[#d1f391] dark:text-[#14201b]" />
          </Button>
        )}
      </div>
    </section>
  );
}
