import Link from "next/link";
import {
  ArrowUp,
  Banknote,
  RotateCcw,
  ShieldCheck,
  Truck,
  Zap,
} from "lucide-react";

const shopLinks = [
  { label: "All Products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "Brands", href: "/brands" },
  { label: "Customer Reviews", href: "/reviews" },
];

const accountLinks = [
  { label: "My Profile", href: "/profile" },
  { label: "My Orders", href: "/allorders" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Shopping Cart", href: "/cart" },
];

const legalLinks = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Password Recovery", href: "/forgot-password" },
];

const promises = [
  {
    icon: ShieldCheck,
    title: "100% Authentic",
    description: "Verified brands & official warranty",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Express shipping nationwide",
  },
  {
    icon: RotateCcw,
    title: "14-Day Returns",
    description: "Easy exchanges & full refunds",
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-auto w-full border-t border-[#24362e] bg-[#16231e] text-white dark:border-[#1d2c25] dark:bg-[#0c1310]">
      {/* Subtle top accent line */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-[#d0ed98]/35 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 pt-12 pb-8 sm:px-8 lg:px-12 lg:pt-14">
        {/* Top Section: Brand + Navigation Columns */}
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-2xl font-extrabold tracking-[-0.07em] text-white transition-opacity hover:opacity-85"
            >
              <span className="flex size-9 items-center justify-center rounded-xl bg-[#d0ed98] text-[#14201b] shadow-xs">
                <Zap size={18} fill="currentColor" />
              </span>
              <span>
                techmart<span className="text-[#d0ed98]">.</span>
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-6 text-[#9eb0a3]">
              Thoughtfully chosen tech and essentials designed to make every
              part of your day feel smoother.
            </p>

            <div className="flex items-center gap-2 pt-1 text-xs font-medium text-[#b3c2b6]">
              <span className="size-2 rounded-full bg-[#d0ed98]" />
              <span>Secure online checkout &amp; order tracking</span>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#d0ed98]">
              Shop
            </h3>
            <ul className="space-y-3 text-sm text-[#b3c2b6]">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#d0ed98]">
              Account
            </h3>
            <ul className="space-y-3 text-sm text-[#b3c2b6]">
              {accountLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help & Legal */}
          <div>
            <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#d0ed98]">
              Help &amp; Legal
            </h3>
            <ul className="space-y-3 text-sm text-[#b3c2b6]">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Lower Centered Band: Trust Guarantees */}
        <div className="border-t border-[#24362e] py-8 dark:border-[#1b2922]">
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#24362e] dark:sm:divide-[#1b2922]">
            {promises.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex flex-col items-center text-center sm:px-6"
              >
                <span className="mb-3 flex size-10 items-center justify-center rounded-xl bg-[#d0ed98] text-[#14201b] shadow-sm">
                  <Icon className="size-5" strokeWidth={2} />
                </span>
                <p className="text-sm font-semibold tracking-[-0.01em] text-white">
                  {title}
                </p>
                <p className="mt-1 text-xs leading-5 text-[#9eb0a3]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar: Copyright | Centered Payment Badges | Back to Top */}
        <div className="grid grid-cols-1 items-center gap-5 border-t border-[#24362e] pt-7 text-xs text-[#8da092] lg:grid-cols-3 dark:border-[#1b2922]">
          <p className="text-center lg:text-left">
            © {new Date().getFullYear()} TechMart. All rights reserved.
          </p>

          {/* Centered Payment Cards */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {/* Visa Card */}
            <span
              aria-label="Visa"
              title="Visa"
              className="inline-flex h-9 w-15 items-center justify-center rounded-lg bg-[#fafaf8] shadow-sm ring-1 ring-black/10"
            >
              <svg
                viewBox="0 0 58 20"
                className="h-3.5 w-auto"
                aria-hidden="true"
              >
                <text
                  x="29"
                  y="16"
                  textAnchor="middle"
                  fill="#1A1F71"
                  fontFamily="Arial, Helvetica, sans-serif"
                  fontWeight="900"
                  fontStyle="italic"
                  fontSize="18"
                  letterSpacing="-0.6"
                >
                  VISA
                </text>
              </svg>
            </span>

            {/* Mastercard Card */}
            <span
              aria-label="Mastercard"
              title="Mastercard"
              className="inline-flex h-9 w-15 items-center justify-center rounded-lg bg-[#fafaf8] shadow-sm ring-1 ring-black/10"
            >
              <svg
                viewBox="0 0 36 22"
                className="h-5 w-auto"
                aria-hidden="true"
              >
                <circle cx="13" cy="11" r="8.5" fill="#EB001B" />
                <circle cx="23" cy="11" r="8.5" fill="#F79E1B" />
                <path
                  d="M18 4.4A8.48 8.48 0 0 0 14.7 11c0 2.66 1.24 5.04 3.3 6.6a8.48 8.48 0 0 0 3.3-6.6c0-2.66-1.24-5.04-3.3-6.6Z"
                  fill="#FF5F00"
                />
              </svg>
            </span>

            {/* Cash on Delivery Card */}
            <span
              aria-label="Cash on Delivery"
              title="Cash on Delivery"
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#fafaf8] pr-3 pl-1.5 shadow-sm ring-1 ring-black/10"
            >
              <span className="flex size-6 items-center justify-center rounded-md bg-[#16231e] text-[#d0ed98]">
                <Banknote className="size-3.5" strokeWidth={2.2} />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-sans text-[10px] font-black tracking-[0.06em] text-[#16231e]">
                  CASH
                </span>
                <span className="mt-0.5 font-sans text-[7px] font-bold tracking-[0.09em] text-[#53665a]">
                  ON DELIVERY
                </span>
              </span>
            </span>
          </div>

          <div className="flex justify-center lg:justify-end">
            <a
              href="#top"
              className="group inline-flex items-center gap-2.5 text-xs font-semibold text-[#c9d6cc] transition-colors hover:text-white"
            >
              <span>Back to top</span>
              <span className="flex size-8 items-center justify-center rounded-full bg-[#d0ed98] text-[#14201b] shadow-xs transition-transform group-hover:-translate-y-0.5">
                <ArrowUp className="size-3.5" strokeWidth={2.4} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
