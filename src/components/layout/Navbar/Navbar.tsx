"use client";
import { useState } from "react";
import { Button } from "@base-ui/react";
import {
  Award,
  Heart,
  LayoutGrid,
  LogIn,
  LogOut,
  Menu,
  Package,
  ShoppingBag,
  Store,
  User,
  UserPlus,
  X,
  Zap,
} from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStoreCounters } from "@/contexts/StoreCountersContext";
import ThemeToggle from "./ThemeToggle";
import UserAvatarMenu from "./UserAvatarMenu";

const publicLinks = [
  {
    name: "Products",
    path: "/products",
    icon: Store,
  },
  {
    name: "Categories",
    path: "/categories",
    icon: LayoutGrid,
  },
  {
    name: "Brands",
    path: "/brands",
    icon: Award,
  },
];
const protectedLinks = [
  {
    name: "Orders",
    path: "/allorders",
    icon: Package,
  },
  {
    name: "Cart",
    path: "/cart",
    icon: ShoppingBag,
  },
  {
    name: "Wishlist",
    path: "/wishlist",
    icon: Heart,
  },
];

function CounterBadge({
  count,
  floating = false,
}: {
  count: number;
  floating?: boolean;
}) {
  if (count <= 0) return null;
  const label = count > 99 ? "99+" : String(count);

  return (
    <span
      aria-label={`${count} items`}
      className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1d2c26] px-1.5 text-[11px] leading-none font-bold text-[#d0ed98] tabular-nums shadow-xs transition-transform dark:bg-[#d0ed98] dark:text-[#14201b] ${
        floating
          ? "pointer-events-none absolute -top-1.5 -right-1.5 ring-2 ring-[#fafaf8] dark:ring-[#111916]"
          : "ml-0.5"
      }`}
    >
      {label}
    </span>
  );
}

export default function Navbar() {
  const session = useSession();
  
  const pathname = usePathname();
  const { cartCount, wishlistCount } = useStoreCounters();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) =>
    pathname === path || pathname?.startsWith(`${path}/`);

  const linkClass = (path: string) =>
    `relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
      isActive(path)
        ? "bg-[#edf2e5] font-semibold text-[#1d2c26] dark:bg-[#24352d] dark:text-[#d0ed98]"
        : "text-[#454f44] hover:bg-[#edf2e5]/70 hover:text-[#1d2c26] dark:text-[#b4c0b5] dark:hover:bg-[#1e2b25] dark:hover:text-[#eef2ea]"
    }`;

  return (
    <div className="sticky top-0 z-40">
      <div className="bg-[#1d2c26] px-4 py-2 text-center text-xs tracking-wide text-white/95 dark:bg-[#0b110f]">
        Good tech. Great possibilities.{" "}
        <span className="ml-1.5 font-medium text-[#d0ed98]">
          Find your next everyday upgrade.
        </span>
      </div>
      <div className="border-b border-[#e2e5dc]/80 bg-[#fafaf8]/90 backdrop-blur-md dark:border-[#2a3a32] dark:bg-[#111916]/90">
        <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-12">
          <Link
            href="/"
            aria-label="TechMart home"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5 text-xl font-extrabold tracking-[-0.08em] text-[#192321] transition-opacity hover:opacity-85 dark:text-[#eef2ea]"
          >
            <span className="flex size-8.5 items-center justify-center rounded-xl bg-[#1d2c26] text-[#d1f391] shadow-xs dark:bg-[#d0ed98] dark:text-[#14201b]">
              <Zap size={18} fill="currentColor" />
            </span>
            <span>
              techmart<span className="text-[#63893d] dark:text-[#d0ed98]">.</span>
            </span>
          </Link>

          {/* Desktop Navigation (authenticated users only) */}
          {session.status === "authenticated" && (
            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-1 md:flex"
            >
              {publicLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    aria-current={isActive(link.path) ? "page" : undefined}
                    className={linkClass(link.path)}
                  >
                    <Icon className="size-3.5" aria-hidden="true" />
                    {link.name}
                  </Link>
                );
              })}
              {protectedLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    aria-current={isActive(link.path) ? "page" : undefined}
                    className={linkClass(link.path)}
                  >
                    <Icon className="size-3.5" aria-hidden="true" />
                    {link.name}
                    {link.path === "/cart" && (
                      <CounterBadge count={cartCount} />
                    )}
                    {link.path === "/wishlist" && (
                      <CounterBadge count={wishlistCount} />
                    )}
                  </Link>
                );
              })}
            </nav>
          )}

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />

            {session.status == "authenticated" && (
              <>
                <Link
                  href="/wishlist"
                  aria-label="Open wishlist"
                  className="relative flex size-9 items-center justify-center rounded-full border border-[#d9dfd3] bg-white text-[#192321] transition-colors hover:border-[#b9c6ad] hover:bg-[#edf2e5] md:hidden dark:border-[#2a3a32] dark:bg-[#192420] dark:text-[#eef2ea] dark:hover:bg-[#22302a]"
                >
                  <Heart className="size-4" />
                  <CounterBadge count={wishlistCount} floating />
                </Link>
                <Link
                  href="/cart"
                  aria-label="Open shopping cart"
                  className="relative flex size-9 items-center justify-center rounded-full border border-[#d9dfd3] bg-white text-[#192321] transition-colors hover:border-[#b9c6ad] hover:bg-[#edf2e5] md:hidden dark:border-[#2a3a32] dark:bg-[#192420] dark:text-[#eef2ea] dark:hover:bg-[#22302a]"
                >
                  <ShoppingBag className="size-4" />
                  <CounterBadge count={cartCount} floating />
                </Link>
                <div className="hidden md:block">
                  <UserAvatarMenu />
                </div>
              </>
            )}

            {session.status === "unauthenticated" && (
              <div className="flex items-center gap-2">
                <Link
                  href="/auth/signin"
                  className="flex items-center gap-1.5 rounded-full border border-[#d9dfd3] bg-white px-4 py-2 text-xs font-semibold text-[#192321] transition-colors hover:border-[#b9c6ad] hover:bg-[#eaf1e0] dark:border-[#2a3a32] dark:bg-[#192420] dark:text-[#eef2ea] dark:hover:bg-[#22302a]"
                >
                  <LogIn className="size-3.5" aria-hidden="true" />
                  SignIn
                </Link>
                <Link
                  href="/auth/signup"
                  className="flex items-center gap-1.5 rounded-full bg-[#1d2c26] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#364e40] dark:bg-[#d0ed98] dark:text-[#14201b] dark:hover:bg-[#e2f7bb]"
                >
                  <UserPlus className="size-3.5" aria-hidden="true" />
                  SignUp
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle (authenticated users only) */}
            {session.status === "authenticated" && (
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                className="flex size-9 items-center justify-center rounded-full border border-[#d9dfd3] bg-white text-[#192321] transition-colors hover:bg-[#edf2e5] md:hidden dark:border-[#2a3a32] dark:bg-[#192420] dark:text-[#eef2ea] dark:hover:bg-[#22302a]"
              >
                {mobileMenuOpen ? (
                  <X className="size-4" />
                ) : (
                  <Menu className="size-4" />
                )}
              </button>
            )}
          </div>
        </header>

        {/* Mobile Drawer Menu (authenticated users only) */}
        {mobileMenuOpen && session.status === "authenticated" && (
          <div className="border-t border-[#e2e5dc] bg-[#fafaf8] px-5 py-4 md:hidden dark:border-[#2a3a32] dark:bg-[#111916]">
            {/* Mobile Account Summary */}
            <Link
              href="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className="mb-3 flex items-center gap-3 rounded-2xl border border-[#e2e5dc] bg-white p-3 transition-colors hover:bg-[#edf2e5]/60 dark:border-[#2a3a32] dark:bg-[#192420]"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#1d2c26] text-xs font-bold text-[#d0ed98] dark:bg-[#d0ed98] dark:text-[#14201b]">
                {(session.data?.user?.name || session.data?.user?.email || "TM")
                  .trim()
                  .slice(0, 2)
                  .toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-[#192321] dark:text-[#eef2ea]">
                  {session.data?.user?.name || "TechMart Member"}
                </p>
                {session.data?.user?.email && (
                  <p className="truncate text-xs text-[#596154] dark:text-[#a5b2a6]">
                    {session.data.user.email}
                  </p>
                )}
              </div>
              <User className="size-4 shrink-0 text-[#577941] dark:text-[#d0ed98]" />
            </Link>

            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-1.5"
            >
              {publicLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={isActive(link.path) ? "page" : undefined}
                    className={`flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive(link.path)
                        ? "bg-[#edf2e5] font-semibold text-[#1d2c26] dark:bg-[#24352d] dark:text-[#d0ed98]"
                        : "text-[#454f44] hover:bg-[#edf2e5]/70 dark:text-[#b4c0b5] dark:hover:bg-[#1e2b25]"
                    }`}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {link.name}
                  </Link>
                );
              })}

              {session.status == "authenticated" &&
                protectedLinks.map((link) => {
                  const Icon = link.icon;
                  const badgeCount =
                    link.path === "/cart"
                      ? cartCount
                      : link.path === "/wishlist"
                        ? wishlistCount
                        : 0;

                  return (
                    <Link
                      key={link.path}
                      href={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={isActive(link.path) ? "page" : undefined}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive(link.path)
                          ? "bg-[#edf2e5] font-semibold text-[#1d2c26] dark:bg-[#24352d] dark:text-[#d0ed98]"
                          : "text-[#454f44] hover:bg-[#edf2e5]/70 dark:text-[#b4c0b5] dark:hover:bg-[#1e2b25]"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="size-4" aria-hidden="true" />
                        {link.name}
                      </span>
                      {badgeCount > 0 && (
                        <span className="inline-flex h-5.5 min-w-5.5 items-center justify-center rounded-full bg-[#1d2c26] px-1.5 text-[11px] leading-none font-bold text-[#d0ed98] tabular-nums dark:bg-[#d0ed98] dark:text-[#14201b]">
                          {badgeCount > 99 ? "99+" : badgeCount}
                        </span>
                      )}
                    </Link>
                  );
                })}
            </nav>

            <div className="mt-4 flex gap-2 border-t border-[#e2e5dc] pt-4 dark:border-[#2a3a32]">
              <Button
                onClick={() => {
                  setMobileMenuOpen(false);
                  signOut({ callbackUrl: "/auth/signin" });
                }}
                className="flex h-10 w-full items-center justify-center gap-1.5 rounded-full border border-[#d9dfd3] bg-white text-xs font-semibold text-[#192321] transition-colors hover:bg-[#eaf1e0] dark:border-[#2a3a32] dark:bg-[#192420] dark:text-[#eef2ea]"
              >
                <LogOut className="size-3.5" aria-hidden="true" />
                SignOut
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
