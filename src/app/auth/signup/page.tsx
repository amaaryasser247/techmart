"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Heart,
  Loader2,
  LockKeyhole,
  Mail,
  Phone,
  ShieldCheck,
  User,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authService } from "@/services/AuthService";

const signUpSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, "Name must be at least 3 characters.")
      .max(50, "Name must be 50 characters or fewer."),
    email: z
      .string()
      .trim()
      .min(1, "Email address is required.")
      .email("Please enter a valid email address."),
    phone: z
      .string()
      .trim()
      .min(1, "Phone number is required.")
      .regex(
        /^01[0125][0-9]{8}$/,
        "Enter a valid Egyptian phone number (e.g. 01012345678)."
      ),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters.")
      .max(100, "Password is too long."),
    rePassword: z.string().min(1, "Please confirm your password."),
  })
  .refine((data) => data.password === data.rePassword, {
    path: ["rePassword"],
    message: "Passwords do not match.",
  });

type SignUpFormValues = z.infer<typeof signUpSchema>;

const perks = [
  {
    icon: Heart,
    text: "Personalized tech picks & wishlist",
  },
  {
    icon: ShieldCheck,
    text: "Protected checkout & order history",
  },
  {
    icon: Check,
    text: "Fast account setup in under a minute",
  },
];

function getPasswordStrength(password: string) {
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password) || /[^A-Za-z0-9]/.test(password)) score++;

  if (!password) return { score: 0, label: "", color: "bg-[#e2e5dc]" };
  if (score <= 1) return { score: 1, label: "Weak", color: "bg-rose-500" };
  if (score === 2) return { score: 2, label: "Fair", color: "bg-amber-500" };
  if (score === 3) return { score: 3, label: "Good", color: "bg-[#63893d]" };
  return { score: 4, label: "Strong", color: "bg-[#20322a]" };
}

export default function SignUp() {
  const router = useRouter();
  const statusBannerRef = useRef<HTMLDivElement>(null);

  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      rePassword: "",
    },
  });

  const passwordValue = watch("password");
  const strength = getPasswordStrength(passwordValue);

  const onSubmit = async (values: SignUpFormValues) => {
    setServerError(null);
    setSuccessMessage(null);

    try {
      const { ok, data } = await authService.signUp(values);

      if (ok && data.message === "success") {
        setSuccessMessage(
          "Your account has been created! Redirecting to sign in..."
        );
        requestAnimationFrame(() => statusBannerRef.current?.focus());
        setTimeout(() => {
          router.push("/auth/signin");
        }, 1200);
        return;
      }

      const apiMessage =
        data.errors?.msg ||
        data.message ||
        "Could not create your account. Please review your details and try again.";

      setServerError(apiMessage);
      requestAnimationFrame(() => statusBannerRef.current?.focus());
    } catch {
      setServerError(
        "Unable to reach the server right now. Please check your connection and try again."
      );
      requestAnimationFrame(() => statusBannerRef.current?.focus());
    }
  };

  return (
    <main className="relative flex min-h-[calc(100vh-140px)] items-center justify-center bg-[#fafaf8] px-4 py-10 text-[#192321] dark:bg-[#111916] dark:text-[#eef2ea] sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto w-full max-w-5xl">
        <div className="animate-fade-up grid overflow-hidden rounded-[28px] border border-[#e2e5dc] bg-white shadow-[0_20px_60px_-28px_rgba(29,44,38,0.18)] dark:border-[#2a3a32] dark:bg-[#192420] lg:grid-cols-[0.95fr_1.05fr]">
          {/* Editorial Brand Panel (Desktop) */}
          <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#1d2c26] p-10 text-white lg:flex lg:p-12">
            {/* Decorative rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full border border-[#3d5444]/60"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -left-20 size-96 rounded-full border border-[#3d5444]/60"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-16 right-10 size-44 rounded-full bg-[#d0ed98]/10 blur-2xl"
            />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#d0ed98]">
                <span className="size-1.5 rounded-full bg-[#d0ed98]" />
                JOIN TECHMART
              </div>

              <h2 className="mt-8 text-4xl font-semibold leading-[1.08] tracking-[-0.04em]">
                Start your next
                <br />
                everyday{" "}
                <span className="font-serif font-normal italic text-[#d0ed98]">
                  upgrade.
                </span>
              </h2>

              <p className="mt-4 max-w-sm text-sm leading-6 text-[#bac8be]">
                Create your free account to save favorites, breeze through
                checkout, and keep track of every order in one place.
              </p>
            </div>

            <div className="relative z-10 space-y-4">
              <ul className="space-y-3">
                {perks.map(({ icon: Icon, text }) => (
                  <li
                    key={text}
                    className="flex items-center gap-3 text-sm text-[#e3ead8]"
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#2b4035] text-[#d0ed98] ring-1 ring-[#4b6350]">
                      <Icon className="size-4" strokeWidth={1.75} />
                    </span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between border-t border-white/10 pt-5 text-xs text-[#9cb0a1]">
                <span>Free to join</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                  <span className="flex size-6 items-center justify-center rounded-md bg-[#d0ed98] text-[#1d2c26]">
                    <Zap className="size-3.5" fill="currentColor" />
                  </span>
                  techmart.
                </span>
              </div>
            </div>
          </aside>

          {/* Form Panel */}
          <section
            aria-labelledby="signup-heading"
            className="flex flex-col justify-center p-6 sm:p-10 lg:p-12"
          >
            {/* Mobile brand eyebrow */}
            <div className="mb-6 flex items-center gap-2 lg:hidden">
              <span className="flex size-8 items-center justify-center rounded-lg bg-[#1d2c26] text-[#d1f391]">
                <Zap className="size-4" fill="currentColor" />
              </span>
              <span className="text-lg font-extrabold tracking-[-0.06em]">
                techmart<span className="text-[#63893d]">.</span>
              </span>
            </div>

            <div className="mb-6 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5c754b]">
                Create account
              </p>
              <h1
                id="signup-heading"
                className="text-3xl font-semibold tracking-[-0.04em] text-[#192321]"
              >
                Get started with TechMart
              </h1>
              <p className="text-sm leading-6 text-[#596154]">
                Fill in your details below to create your account.
              </p>
            </div>

            {/* Server Error / Success Banner */}
            {serverError && (
              <div
                ref={statusBannerRef}
                role="alert"
                tabIndex={-1}
                aria-live="assertive"
                className="mb-5 flex gap-3 rounded-2xl border border-rose-200 bg-rose-50/90 p-4 text-sm text-rose-800 outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
              >
                <AlertCircle className="mt-0.5 size-4 shrink-0 text-rose-600" />
                <div className="space-y-0.5">
                  <p className="font-medium text-rose-900">Sign up failed</p>
                  <p className="text-xs leading-5 text-rose-700">
                    {serverError}
                  </p>
                </div>
              </div>
            )}

            {successMessage && (
              <div
                ref={statusBannerRef}
                role="status"
                tabIndex={-1}
                aria-live="polite"
                className="mb-5 flex gap-3 rounded-2xl border border-[#b7d397] bg-[#f0f5e8] p-4 text-sm text-[#1d2c26] outline-none focus-visible:ring-2 focus-visible:ring-[#577941]"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#577941]" />
                <div className="space-y-0.5">
                  <p className="font-medium">Account created</p>
                  <p className="text-xs leading-5 text-[#405637]">
                    {successMessage}
                  </p>
                </div>
              </div>
            )}

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-4"
            >
              {/* Full Name */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="name"
                  className="text-sm font-medium text-[#192321]"
                >
                  Full name
                </Label>
                <div className="relative">
                  <User
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#74796f]"
                  />
                  <Input
                    id="name"
                    type="text"
                    placeholder="Ahmed Mohamed"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className="h-11.5 rounded-xl border-[#d9dfd3] bg-[#fafaf8] pl-10 pr-4 text-base text-[#192321] placeholder:text-[#8c9286] transition-colors focus-visible:border-[#577941] focus-visible:bg-white focus-visible:ring-[#577941]/20 md:text-sm"
                    {...register("name")}
                  />
                </div>
                {errors.name && (
                  <p
                    id="name-error"
                    role="alert"
                    className="text-xs font-medium text-rose-600"
                  >
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Email & Phone */}
              <div className="grid gap-4 sm:grid-cols-2">
                {/* Email */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="email"
                    className="text-sm font-medium text-[#192321]"
                  >
                    Email address
                  </Label>
                  <div className="relative">
                    <Mail
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#74796f]"
                    />
                    <Input
                      id="email"
                      type="email"
                      placeholder="name@example.com"
                      autoComplete="email"
                      inputMode="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "email-error" : undefined
                      }
                      className="h-11.5 rounded-xl border-[#d9dfd3] bg-[#fafaf8] pl-10 pr-4 text-base text-[#192321] placeholder:text-[#8c9286] transition-colors focus-visible:border-[#577941] focus-visible:bg-white focus-visible:ring-[#577941]/20 md:text-sm"
                      {...register("email")}
                    />
                  </div>
                  {errors.email && (
                    <p
                      id="email-error"
                      role="alert"
                      className="text-xs font-medium text-rose-600"
                    >
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="phone"
                    className="text-sm font-medium text-[#192321]"
                  >
                    Phone number
                  </Label>
                  <div className="relative">
                    <Phone
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#74796f]"
                    />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="01012345678"
                      autoComplete="tel"
                      inputMode="tel"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={
                        errors.phone ? "phone-error" : undefined
                      }
                      className="h-11.5 rounded-xl border-[#d9dfd3] bg-[#fafaf8] pl-10 pr-4 text-base text-[#192321] placeholder:text-[#8c9286] transition-colors focus-visible:border-[#577941] focus-visible:bg-white focus-visible:ring-[#577941]/20 md:text-sm"
                      {...register("phone")}
                    />
                  </div>
                  {errors.phone && (
                    <p
                      id="phone-error"
                      role="alert"
                      className="text-xs font-medium text-rose-600"
                    >
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="password"
                  className="text-sm font-medium text-[#192321]"
                >
                  Password
                </Label>
                <div className="relative">
                  <LockKeyhole
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#74796f]"
                  />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    autoComplete="new-password"
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={
                      errors.password
                        ? "password-error"
                        : "password-strength-hint"
                    }
                    className="h-11.5 rounded-xl border-[#d9dfd3] bg-[#fafaf8] pl-10 pr-12 text-base text-[#192321] placeholder:text-[#8c9286] transition-colors focus-visible:border-[#577941] focus-visible:bg-white focus-visible:ring-[#577941]/20 md:text-sm"
                    {...register("password")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-1.5 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#596154] transition-colors hover:bg-[#e9efdf] hover:text-[#192321] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#577941]"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    aria-pressed={showPassword}
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>
                </div>

                {/* Live Password Strength Meter */}
                {passwordValue ? (
                  <div
                    id="password-strength-hint"
                    className="flex items-center gap-2.5 pt-1"
                  >
                    <div className="flex flex-1 gap-1">
                      {[1, 2, 3, 4].map((level) => (
                        <span
                          key={level}
                          className={`h-1.5 flex-1 rounded-full transition-colors ${
                            level <= strength.score
                              ? strength.color
                              : "bg-[#e2e5dc]"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-medium text-[#596154]">
                      {strength.label}
                    </span>
                  </div>
                ) : (
                  <p
                    id="password-strength-hint"
                    className="text-[11px] text-[#74796f]"
                  >
                    Use at least 6 characters. Adding numbers & uppercase makes
                    it stronger.
                  </p>
                )}

                {errors.password && (
                  <p
                    id="password-error"
                    role="alert"
                    className="text-xs font-medium text-rose-600"
                  >
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="rePassword"
                  className="text-sm font-medium text-[#192321]"
                >
                  Confirm password
                </Label>
                <div className="relative">
                  <LockKeyhole
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#74796f]"
                  />
                  <Input
                    id="rePassword"
                    type={showRePassword ? "text" : "password"}
                    placeholder="Re-enter your password"
                    autoComplete="new-password"
                    aria-invalid={Boolean(errors.rePassword)}
                    aria-describedby={
                      errors.rePassword ? "rePassword-error" : undefined
                    }
                    className="h-11.5 rounded-xl border-[#d9dfd3] bg-[#fafaf8] pl-10 pr-12 text-base text-[#192321] placeholder:text-[#8c9286] transition-colors focus-visible:border-[#577941] focus-visible:bg-white focus-visible:ring-[#577941]/20 md:text-sm"
                    {...register("rePassword")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowRePassword((prev) => !prev)}
                    className="absolute right-1.5 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#596154] transition-colors hover:bg-[#e9efdf] hover:text-[#192321] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#577941]"
                    aria-label={
                      showRePassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    aria-pressed={showRePassword}
                  >
                    {showRePassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>
                </div>
                {errors.rePassword && (
                  <p
                    id="rePassword-error"
                    role="alert"
                    className="text-xs font-medium text-rose-600"
                  >
                    {errors.rePassword.message}
                  </p>
                )}
              </div>

              {/* Submit */}
              <Button
                type="submit"
                disabled={isSubmitting || Boolean(successMessage)}
                className="group mt-2 h-12 w-full cursor-pointer rounded-full bg-[#20322a] text-sm font-semibold text-white transition-all hover:bg-[#3e5743] focus-visible:ring-[#577941]/40 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    <span>Create account</span>
                    <ArrowRight className="ml-1.5 size-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </Button>
            </form>

            {/* Sign In link */}
            <div className="mt-6 border-t border-[#e9ece4] pt-5 text-center text-sm text-[#596154]">
              Already have an account?{" "}
              <Link
                href="/auth/signin"
                className="font-semibold text-[#1d2c26] underline decoration-[#a7bf8a] underline-offset-4 transition-colors hover:text-[#405637] hover:decoration-[#405637]"
              >
                Sign in
              </Link>
            </div>

            {/* Legal */}
            <p className="mt-4 text-center text-xs leading-5 text-[#74796f]">
              By creating an account, you agree to our{" "}
              <Link
                href="/terms"
                className="underline underline-offset-2 transition-colors hover:text-[#192321]"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="underline underline-offset-2 transition-colors hover:text-[#192321]"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
