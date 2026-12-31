"use client";

import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";

export default function SignOutCardBtn() {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={() => signOut({ callbackUrl: "/auth/signin" })}
      className="h-10 rounded-full border-[#d9dfd3] bg-white px-5 text-xs font-semibold text-rose-600 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 dark:border-[#2a3a32] dark:bg-[#192420] dark:text-rose-400 dark:hover:bg-rose-950/40"
    >
      <LogOut className="mr-1.5 size-3.5" />
      Sign out
    </Button>
  );
}
