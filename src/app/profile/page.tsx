import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { jwtDecode } from "jwt-decode";
import {
  ArrowRight,
  BadgeCheck,
  Heart,
  Mail,
  Package,
  ShieldCheck,
  ShoppingBag,
  Store,
  User,
} from "lucide-react";
import { authOptions } from "@/lib/auth";
import { cartService } from "@/services/CartService";
import ProfileSettings from "./ProfileSettings";
import SignOutCardBtn from "./SignOutCardBtn";

export const metadata = {
  title: "My Profile | TechMart",
  description: "Manage your TechMart account details, orders, wishlist, and cart.",
};

function getInitials(name?: string | null, email?: string | null): string {
  const cleanName = (name ?? "").trim();
  if (cleanName) {
    const parts = cleanName.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return cleanName.slice(0, 2).toUpperCase();
  }
  const cleanEmail = (email ?? "").trim();
  if (cleanEmail) return cleanEmail.slice(0, 2).toUpperCase();
  return "TM";
}

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/auth/signin");
  }

  const { name, email, role, token } = session.user;
  const displayName = name || "TechMart Member";
  const initials = getInitials(name, email);

  let decodedId: string | null = null;
  try {
    if (token) {
      const decoded = jwtDecode<{ id?: string }>(token);
      decodedId = decoded.id ?? null;
    }
  } catch {
    decodedId = null;
  }

  let cartCount = 0;
  try {
    const cart = await cartService.getUserCart(token);
    cartCount = cart?.numOfCartItems ?? 0;
  } catch {
    cartCount = 0;
  }

  const quickLinks = [
    {
      title: "My Orders",
      description: "Track shipments and view past purchases.",
      href: "/allorders",
      icon: Package,
      badge: null as string | null,
    },
    {
      title: "Shopping Cart",
      description: "Review items ready for checkout.",
      href: "/cart",
      icon: ShoppingBag,
      badge: cartCount > 0 ? `${cartCount} in bag` : null,
    },
    {
      title: "My Wishlist",
      description: "Revisit the products you saved for later.",
      href: "/wishlist",
      icon: Heart,
      badge: null as string | null,
    },
    {
      title: "Explore Store",
      description: "Discover new tech and everyday essentials.",
      href: "/products",
      icon: Store,
      badge: null as string | null,
    },
  ];

  return (
    <main
      id="main-content"
      className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-12 lg:px-12"
    >
      {/* Profile Hero Banner */}
      <section className="animate-fade-up relative overflow-hidden rounded-[28px] border border-[#e2e5dc] bg-white shadow-[0_20px_50px_-30px_rgba(29,44,38,0.18)] dark:border-[#2a3a32] dark:bg-[#192420]">
        {/* Dark Forest Cover Strip */}
        <div className="relative h-32 bg-[#1d2c26] sm:h-36 dark:bg-[#141d19]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-12 size-56 rounded-full border border-[#3d5444]/60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 left-10 size-64 rounded-full border border-[#3d5444]/50"
          />
        </div>

        {/* Avatar + Identity Row */}
        <div className="relative px-6 pb-8 sm:px-10">
          <div className="-mt-12 flex flex-col items-start justify-between gap-4 sm:-mt-14 sm:flex-row sm:items-end">
            <div className="flex items-end gap-4">
              <div className="relative flex size-24 items-center justify-center rounded-3xl border-4 border-white bg-[#1d2c26] text-2xl font-bold tracking-tight text-[#d0ed98] shadow-md dark:border-[#192420] dark:bg-[#d0ed98] dark:text-[#14201b] sm:size-28 sm:text-3xl">
                {initials}
                <span
                  aria-hidden="true"
                  className="absolute right-1.5 bottom-1.5 size-4 rounded-full border-2 border-white bg-emerald-500 dark:border-[#192420]"
                />
              </div>

              <div className="pb-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-semibold tracking-[-0.03em] text-[#192321] dark:text-[#eef2ea] sm:text-3xl">
                    {displayName}
                  </h1>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#edf2e5] px-2.5 py-0.5 text-[11px] font-semibold capitalize text-[#405637] dark:bg-[#24352d] dark:text-[#d0ed98]">
                    <BadgeCheck className="size-3.5" />
                    {role || "user"}
                  </span>
                </div>
                {email && (
                  <p className="mt-1 text-sm text-[#596154] dark:text-[#a5b2a6]">
                    {email}
                  </p>
                )}
              </div>
            </div>

            <SignOutCardBtn />
          </div>

          {/* Account Info Pills */}
          <div className="mt-8 grid gap-4 border-t border-[#e9ece4] pt-6 dark:border-[#2a3a32] sm:grid-cols-3">
            <div className="rounded-2xl border border-[#e9ece4] bg-[#fafaf8] p-4 dark:border-[#2a3a32] dark:bg-[#141d19]">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#5c754b] dark:text-[#a8d46f]">
                <User className="size-3.5" />
                Full Name
              </div>
              <p className="mt-1.5 truncate text-sm font-semibold text-[#192321] dark:text-[#eef2ea]">
                {displayName}
              </p>
            </div>

            <div className="rounded-2xl border border-[#e9ece4] bg-[#fafaf8] p-4 dark:border-[#2a3a32] dark:bg-[#141d19]">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#5c754b] dark:text-[#a8d46f]">
                <Mail className="size-3.5" />
                Email Address
              </div>
              <p className="mt-1.5 truncate text-sm font-semibold text-[#192321] dark:text-[#eef2ea]">
                {email || "Not provided"}
              </p>
            </div>

            <div className="rounded-2xl border border-[#e9ece4] bg-[#fafaf8] p-4 dark:border-[#2a3a32] dark:bg-[#141d19]">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#5c754b] dark:text-[#a8d46f]">
                <ShieldCheck className="size-3.5" />
                Account Status
              </div>
              <p className="mt-1.5 truncate text-sm font-semibold text-[#192321] dark:text-[#eef2ea]">
                Active{decodedId ? ` · #${decodedId.slice(-6).toUpperCase()}` : ""}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Account Settings: Edit Profile & Change Password */}
      <ProfileSettings
        initialName={displayName}
        initialEmail={email || ""}
      />

      {/* Quick Shortcuts */}
      <section aria-labelledby="shortcuts-heading" className="mt-8">
        <h2
          id="shortcuts-heading"
          className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#5c754b] dark:text-[#a8d46f]"
        >
          Quick Access
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map(({ title, description, href, icon: Icon, badge }) => (
            <Link
              key={href}
              href={href}
              className="group flex flex-col justify-between rounded-2xl border border-[#e2e5dc] bg-white p-5 shadow-[0_6px_22px_-16px_rgba(29,44,38,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#b9c6ad] dark:border-[#2a3a32] dark:bg-[#192420] dark:hover:border-[#3d5a46]"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-[#edf2e5] text-[#1d2c26] dark:bg-[#24352d] dark:text-[#d0ed98]">
                    <Icon className="size-5" strokeWidth={1.7} />
                  </span>
                  {badge && (
                    <span className="rounded-full bg-[#1d2c26] px-2.5 py-0.5 text-[10px] font-bold text-[#d0ed98] dark:bg-[#d0ed98] dark:text-[#14201b]">
                      {badge}
                    </span>
                  )}
                </div>
                <h3 className="text-base font-semibold tracking-tight text-[#192321] dark:text-[#eef2ea]">
                  {title}
                </h3>
                <p className="mt-1 text-xs leading-5 text-[#596154] dark:text-[#a5b2a6]">
                  {description}
                </p>
              </div>

              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#405637] group-hover:text-[#1d2c26] dark:text-[#a8d46f] dark:group-hover:text-[#d0ed98]">
                Open
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
