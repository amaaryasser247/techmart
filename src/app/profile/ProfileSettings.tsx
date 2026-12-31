"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Mail,
  Phone,
  Save,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/toast";
import { authService } from "@/services/AuthService";

const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Name must be at least 3 characters.")
    .max(50, "Name must be 50 characters or fewer."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(
      /^01[0125][0-9]{8}$/,
      "Enter a valid Egyptian phone number (e.g. 01012345678).",
    ),
});

const passwordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(6, "Current password must be at least 6 characters."),
    password: z
      .string()
      .min(6, "New password must be at least 6 characters.")
      .max(100, "Password is too long."),
    rePassword: z.string().min(1, "Please confirm your new password."),
  })
  .refine((data) => data.password === data.rePassword, {
    path: ["rePassword"],
    message: "Passwords do not match.",
  });

type ProfileFormValues = z.infer<typeof profileSchema>;
type PasswordFormValues = z.infer<typeof passwordSchema>;

export default function ProfileSettings({
  initialName,
  initialEmail,
}: {
  initialName: string;
  initialEmail: string;
}) {
  const router = useRouter();
  const { update } = useSession();
  const [showPasswords, setShowPasswords] = useState(false);

  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: initialName,
      email: initialEmail,
      phone: "",
    },
  });

  const passwordForm = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      currentPassword: "",
      password: "",
      rePassword: "",
    },
  });

  async function onUpdateProfile(values: ProfileFormValues) {
    try {
      const result = await authService.updateLoggedUserData(values);
      if (!result.ok) {
        toast.add({
          title: "Update failed",
          description:
            result.message || "Could not update profile details. Please try again.",
          type: "error",
        });
        return;
      }

      await update({
        name: result.data.user?.name ?? values.name,
        email: result.data.user?.email ?? values.email,
      });
      router.refresh();
      toast.add({
        title: "Profile updated",
        description: "Your account information has been saved.",
        type: "success",
      });
    } catch {
      toast.add({
        title: "Error",
        description: "Could not reach the server. Please try again.",
        type: "error",
      });
    }
  }

  async function onChangePassword(values: PasswordFormValues) {
    try {
      const result = await authService.changeMyPassword(values);
      if (!result.ok) {
        toast.add({
          title: "Password change failed",
          description:
            result.message || "Please verify your current password and try again.",
          type: "error",
        });
        return;
      }

      if (result.data.token) {
        await update({ token: result.data.token });
      }
      passwordForm.reset();
      toast.add({
        title: "Password updated",
        description: "Your password has been changed successfully.",
        type: "success",
      });
    } catch {
      toast.add({
        title: "Error",
        description: "Could not reach the server. Please try again.",
        type: "error",
      });
    }
  }

  return (
    <section
      aria-label="Account settings"
      className="mt-8 grid gap-6 lg:grid-cols-2"
    >
      {/* Update Profile Form */}
      <div className="rounded-[24px] border border-[#e2e5dc] bg-white p-6 shadow-[0_10px_30px_-24px_rgba(29,44,38,0.16)] dark:border-[#2a3a32] dark:bg-[#192420] sm:p-7">
        <div className="mb-6 flex items-center gap-3 border-b border-[#e9ece4] pb-4 dark:border-[#2a3a32]">
          <span className="flex size-10 items-center justify-center rounded-xl bg-[#edf2e5] text-[#1d2c26] dark:bg-[#24352d] dark:text-[#d0ed98]">
            <User className="size-5" />
          </span>
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-[#192321] dark:text-[#eef2ea]">
              Edit Profile
            </h2>
            <p className="text-xs text-[#596154] dark:text-[#a5b2a6]">
              Update your name, email, and phone number
            </p>
          </div>
        </div>

        <form
          onSubmit={profileForm.handleSubmit(onUpdateProfile)}
          noValidate
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <Label htmlFor="profile-name">Full name</Label>
            <div className="relative">
              <User
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#74796f]"
              />
              <Input
                id="profile-name"
                type="text"
                className="h-11 rounded-xl border-[#d9dfd3] bg-[#fafaf8] pr-4 pl-10 text-sm dark:border-[#2a3a32] dark:bg-[#111916]"
                {...profileForm.register("name")}
              />
            </div>
            {profileForm.formState.errors.name && (
              <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                {profileForm.formState.errors.name.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="profile-email">Email address</Label>
            <div className="relative">
              <Mail
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#74796f]"
              />
              <Input
                id="profile-email"
                type="email"
                className="h-11 rounded-xl border-[#d9dfd3] bg-[#fafaf8] pr-4 pl-10 text-sm dark:border-[#2a3a32] dark:bg-[#111916]"
                {...profileForm.register("email")}
              />
            </div>
            {profileForm.formState.errors.email && (
              <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                {profileForm.formState.errors.email.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="profile-phone">Phone number</Label>
            <div className="relative">
              <Phone
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#74796f]"
              />
              <Input
                id="profile-phone"
                type="tel"
                placeholder="01012345678"
                className="h-11 rounded-xl border-[#d9dfd3] bg-[#fafaf8] pr-4 pl-10 text-sm dark:border-[#2a3a32] dark:bg-[#111916]"
                {...profileForm.register("phone")}
              />
            </div>
            {profileForm.formState.errors.phone && (
              <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                {profileForm.formState.errors.phone.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            disabled={profileForm.formState.isSubmitting}
            className="mt-2 h-11 w-full rounded-full bg-[#1d2c26] text-sm font-semibold text-white hover:bg-[#364e40] dark:bg-[#d0ed98] dark:text-[#14201b] dark:hover:bg-[#e2f7bb]"
          >
            {profileForm.formState.isSubmitting ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="mr-2 size-4" />
                Save Changes
              </>
            )}
          </Button>
        </form>
      </div>

      {/* Change Password Form */}
      <div className="rounded-[24px] border border-[#e2e5dc] bg-white p-6 shadow-[0_10px_30px_-24px_rgba(29,44,38,0.16)] dark:border-[#2a3a32] dark:bg-[#192420] sm:p-7">
        <div className="mb-6 flex items-center justify-between gap-3 border-b border-[#e9ece4] pb-4 dark:border-[#2a3a32]">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#edf2e5] text-[#1d2c26] dark:bg-[#24352d] dark:text-[#d0ed98]">
              <KeyRound className="size-5" />
            </span>
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-[#192321] dark:text-[#eef2ea]">
                Change Password
              </h2>
              <p className="text-xs text-[#596154] dark:text-[#a5b2a6]">
                Keep your account secure with a fresh password
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowPasswords((p) => !p)}
            aria-label={showPasswords ? "Hide passwords" : "Show passwords"}
            className="flex size-9 items-center justify-center rounded-full border border-[#d9dfd3] text-[#596154] hover:bg-[#edf2e5] dark:border-[#2a3a32] dark:text-[#a5b2a6] dark:hover:bg-[#24352d]"
          >
            {showPasswords ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )}
          </button>
        </div>

        <form
          onSubmit={passwordForm.handleSubmit(onChangePassword)}
          noValidate
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <Label htmlFor="current-password">Current password</Label>
            <Input
              id="current-password"
              type={showPasswords ? "text" : "password"}
              placeholder="Enter current password"
              autoComplete="current-password"
              className="h-11 rounded-xl border-[#d9dfd3] bg-[#fafaf8] px-3.5 text-sm dark:border-[#2a3a32] dark:bg-[#111916]"
              {...passwordForm.register("currentPassword")}
            />
            {passwordForm.formState.errors.currentPassword && (
              <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                {passwordForm.formState.errors.currentPassword.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="new-user-password">New password</Label>
            <Input
              id="new-user-password"
              type={showPasswords ? "text" : "password"}
              placeholder="At least 6 characters"
              autoComplete="new-password"
              className="h-11 rounded-xl border-[#d9dfd3] bg-[#fafaf8] px-3.5 text-sm dark:border-[#2a3a32] dark:bg-[#111916]"
              {...passwordForm.register("password")}
            />
            {passwordForm.formState.errors.password && (
              <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                {passwordForm.formState.errors.password.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="confirm-user-password">Confirm new password</Label>
            <Input
              id="confirm-user-password"
              type={showPasswords ? "text" : "password"}
              placeholder="Re-enter new password"
              autoComplete="new-password"
              className="h-11 rounded-xl border-[#d9dfd3] bg-[#fafaf8] px-3.5 text-sm dark:border-[#2a3a32] dark:bg-[#111916]"
              {...passwordForm.register("rePassword")}
            />
            {passwordForm.formState.errors.rePassword && (
              <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                {passwordForm.formState.errors.rePassword.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            disabled={passwordForm.formState.isSubmitting}
            className="mt-2 h-11 w-full rounded-full bg-[#1d2c26] text-sm font-semibold text-white hover:bg-[#364e40] dark:bg-[#d0ed98] dark:text-[#14201b] dark:hover:bg-[#e2f7bb]"
          >
            {passwordForm.formState.isSubmitting ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Updating...
              </>
            ) : (
              "Update Password"
            )}
          </Button>
        </form>
      </div>
    </section>
  );
}
