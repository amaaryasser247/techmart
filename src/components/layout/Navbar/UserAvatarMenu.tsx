"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, LogOut, Mail, Settings } from "lucide-react";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
} from "@/components/ui/avatar";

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

export default function UserAvatarMenu() {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const user = session?.user;
  const displayName = user?.name || "TechMart Member";
  const displayEmail = user?.email || "";
  const initials = getInitials(user?.name, user?.email);

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={menuRef} className="relative">
      {/* Avatar Trigger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Account info"
        className="flex items-center gap-2 rounded-full border border-[#d9dfd3] bg-white py-1 pr-2.5 pl-1 text-left shadow-xs transition-colors hover:border-[#b9c6ad] hover:bg-[#edf2e5]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#577941] dark:border-[#2a3a32] dark:bg-[#192420] dark:hover:border-[#3d5a46] dark:hover:bg-[#22302a]"
      >
        <Avatar size="default" className="after:border-transparent">
          <AvatarFallback className="bg-[#1d2c26] text-xs font-bold tracking-tight text-[#d0ed98] dark:bg-[#d0ed98] dark:text-[#14201b]">
            {initials}
          </AvatarFallback>
          <AvatarBadge className="bg-emerald-500 ring-[#fafaf8] dark:ring-[#192420]" />
        </Avatar>

        <span className="hidden max-w-24 truncate text-xs font-semibold text-[#192321] lg:inline dark:text-[#eef2ea]">
          {displayName.split(" ")[0]}
        </span>

        <ChevronDown
          aria-hidden="true"
          className={`size-3.5 text-[#596154] transition-transform duration-200 dark:text-[#a5b2a6] ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Compact Account Card Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Account info"
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 6, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 4, scale: 0.97 }
            }
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 mt-2.5 w-68 origin-top-right overflow-hidden rounded-2xl border border-[#e2e5dc] bg-white shadow-[0_22px_50px_-20px_rgba(29,44,38,0.28)] dark:border-[#2a3a32] dark:bg-[#192420]"
          >
            {/* Signed-in Name & Email */}
            <div className="bg-[#f3f6ee] p-4 dark:bg-[#141d19]">
              <div className="flex items-center gap-3">
                <Avatar size="lg" className="after:border-transparent">
                  <AvatarFallback className="bg-[#1d2c26] text-sm font-bold text-[#d0ed98] dark:bg-[#d0ed98] dark:text-[#14201b]">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[#192321] dark:text-[#eef2ea]">
                    {displayName}
                  </p>
                  {displayEmail && (
                    <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-[#596154] dark:text-[#a5b2a6]">
                      <Mail className="size-3 shrink-0" />
                      <span className="truncate">{displayEmail}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Account Settings & Sign Out */}
            <div className="space-y-1 border-t border-[#e9ece4] p-2 dark:border-[#2a3a32]">
              <Link
                href="/profile"
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-[#192321] transition-colors hover:bg-[#edf2e5] dark:text-[#eef2ea] dark:hover:bg-[#22302a]"
              >
                <Settings className="size-4 text-[#577941] dark:text-[#d0ed98]" />
                Profile &amp; Password
              </Link>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  signOut({ callbackUrl: "/auth/signin" });
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-rose-600 transition-colors hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
              >
                <LogOut className="size-4" />
                Sign out
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
