"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Loader2,
  LockKeyhole,
  Mail,
  ShieldCheck,
  ShoppingBag,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface FieldErrors {
  email?: string;
  password?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const perks = [
  {
    icon: ShoppingBag,
    text: "Pick up right where you left off",
  },
  {
    icon: ShieldCheck,
    text: "Secure checkout & order tracking",
  },
  {
    icon: Check,
    text: "Sync your cart across devices",
  },
];

export default function SignIn() {
  const router = useRouter();
  const errorBannerRef = useRef<HTMLDivElement>(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<{ email: boolean; password: boolean }>(
    {
      email: false,
      password: false,
    }
  );

  const validateEmail = (value: string): string | undefined => {
    const trimmed = value.trim();
    if (!trimmed) return "Please enter your email address.";
    if (!EMAIL_PATTERN.test(trimmed))
      return "Please enter a valid email address (e.g. name@example.com).";
    return undefined;
  };

  const validatePassword = (value: string): string | undefined => {
    if (!value) return "Please enter your password.";
    if (value.length < 6) return "Password must be at least 6 characters.";
    return undefined;
  };

  const handleBlur = (field: "email" | "password") => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setFieldErrors((prev) => ({
      ...prev,
      [field]:
        field === "email" ? validateEmail(email) : validatePassword(password),
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    const nextErrors: FieldErrors = {
      email: validateEmail(email),
      password: validatePassword(password),
    };

    setTouched({ email: true, password: true });
    setFieldErrors(nextErrors);

    if (nextErrors.email || nextErrors.password) {
      requestAnimationFrame(() => errorBannerRef.current?.focus());
      return;
    }

    setLoading(true);

    try {
      const response = await signIn("credentials", {
        email: email.trim(),
        password,
        redirect: false,
      });

      if (response?.ok && !response?.error) {
        const params = new URLSearchParams(window.location.search);
        const callbackUrl = params.get("callbackUrl");
        const safeTarget =
          callbackUrl &&
          callbackUrl.startsWith("/") &&
          !callbackUrl.startsWith("//") &&
          !callbackUrl.startsWith("/auth")
            ? callbackUrl
            : "/products";
        router.push(safeTarget);
        router.refresh();
        return;
      }

      setFormError(
        "The email or password you entered is incorrect. Please check your credentials and try again."
      );
      requestAnimationFrame(() => errorBannerRef.current?.focus());
    } catch {
      setFormError(
        "Unable to sign in right now. Please check your connection and try again."
      );
      requestAnimationFrame(() => errorBannerRef.current?.focus());
    } finally {
      setLoading(false);
    }
  };

  const hasValidationSummary = Boolean(
    fieldErrors.email || fieldErrors.password
  );

  return (
    <main className="relative flex min-h-[calc(100vh-140px)] items-center justify-center bg-[#fafaf8] px-4 py-10 text-[#192321] dark:bg-[#111916] dark:text-[#eef2ea] sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto w-full max-w-5xl">
        <div className="animate-fade-up grid overflow-hidden rounded-[28px] border border-[#e2e5dc] bg-white shadow-[0_20px_60px_-28px_rgba(29,44,38,0.18)] dark:border-[#2a3a32] dark:bg-[#192420] lg:grid-cols-[1.02fr_1fr]">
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
                TECHMART ACCOUNT
              </div>

              <h2 className="mt-8 text-4xl font-semibold leading-[1.08] tracking-[-0.04em]">
                Your everyday tech,
                <br />
                all in one{" "}
                <span className="font-serif font-normal italic text-[#d0ed98]">
                  place.
                </span>
              </h2>

              <p className="mt-4 max-w-sm text-sm leading-6 text-[#bac8be]">
                Sign in to manage your orders, revisit your saved favorites, and
                check out faster every time you shop.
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
                <span>Trusted everyday essentials</span>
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
            aria-labelledby="signin-heading"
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

            <div className="mb-7 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5c754b]">
                Welcome back
              </p>
              <h1
                id="signin-heading"
                className="text-3xl font-semibold tracking-[-0.04em] text-[#192321]"
              >
                Sign in to your account
              </h1>
              <p className="text-sm leading-6 text-[#596154]">
                Enter your email and password to continue shopping.
              </p>
            </div>

            {/* Focusable Error Summary / Auth Error Alert */}
            {(formError || hasValidationSummary) && (
              <div
                ref={errorBannerRef}
                role="alert"
                tabIndex={-1}
                aria-live="assertive"
                className="mb-6 flex gap-3 rounded-2xl border border-rose-200 bg-rose-50/90 p-4 text-sm text-rose-800 outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
              >
                <AlertCircle className="mt-0.5 size-4 shrink-0 text-rose-600" />
                <div className="space-y-1">
                  <p className="font-medium text-rose-900">
                    {formError ? "Sign in failed" : "Please check your details"}
                  </p>
                  {formError ? (
                    <p className="text-xs leading-5 text-rose-700">
                      {formError}
                    </p>
                  ) : (
                    <ul className="list-inside list-disc space-y-0.5 text-xs text-rose-700">
                      {fieldErrors.email && (
                        <li>
                          <a href="#email" className="underline">
                            {fieldErrors.email}
                          </a>
                        </li>
                      )}
                      {fieldErrors.password && (
                        <li>
                          <a href="#password" className="underline">
                            {fieldErrors.password}
                          </a>
                        </li>
                      )}
                    </ul>
                  )}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Email */}
              <div className="space-y-2">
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
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                    autoComplete="email"
                    inputMode="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (formError) setFormError(null);
                      if (touched.email) {
                        setFieldErrors((prev) => ({
                          ...prev,
                          email: validateEmail(e.target.value),
                        }));
                      }
                    }}
                    onBlur={() => handleBlur("email")}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={
                      fieldErrors.email ? "email-error" : undefined
                    }
                    className="h-12 rounded-xl border-[#d9dfd3] bg-[#fafaf8] pl-10 pr-4 text-base text-[#192321] placeholder:text-[#8c9286] transition-colors focus-visible:border-[#577941] focus-visible:bg-white focus-visible:ring-[#577941]/20 md:text-sm"
                  />
                </div>

                {fieldErrors.email && (
                  <p
                    id="email-error"
                    role="alert"
                    className="text-xs font-medium text-rose-600"
                  >
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Label
                    htmlFor="password"
                    className="text-sm font-medium text-[#192321]"
                  >
                    Password
                  </Label>

                  <Link
                    href="/forgot-password"
                    className="text-xs font-semibold text-[#405637] transition-colors hover:text-[#1d2c26] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#577941]"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative">
                  <LockKeyhole
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#74796f]"
                  />

                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (formError) setFormError(null);
                      if (touched.password) {
                        setFieldErrors((prev) => ({
                          ...prev,
                          password: validatePassword(e.target.value),
                        }));
                      }
                    }}
                    onBlur={() => handleBlur("password")}
                    aria-invalid={Boolean(fieldErrors.password)}
                    aria-describedby={
                      fieldErrors.password ? "password-error" : undefined
                    }
                    className="h-12 rounded-xl border-[#d9dfd3] bg-[#fafaf8] pl-10 pr-12 text-base text-[#192321] placeholder:text-[#8c9286] transition-colors focus-visible:border-[#577941] focus-visible:bg-white focus-visible:ring-[#577941]/20 md:text-sm"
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

                {fieldErrors.password && (
                  <p
                    id="password-error"
                    role="alert"
                    className="text-xs font-medium text-rose-600"
                  >
                    {fieldErrors.password}
                  </p>
                )}
              </div>

              {/* Remember me */}
              <div className="flex items-center justify-between pt-0.5">
                <div className="flex items-center gap-2.5">
                  <Checkbox
                    id="remember"
                    name="remember"
                    checked={rememberMe}
                    onCheckedChange={(checked) =>
                      setRememberMe(checked === true)
                    }
                    className="size-4.5 rounded-[5px] border-[#b9c2b2] data-checked:border-[#1d2c26] data-checked:bg-[#1d2c26] data-checked:text-[#d0ed98] focus-visible:border-[#577941] focus-visible:ring-[#577941]/25"
                  />
                  <Label
                    htmlFor="remember"
                    className="cursor-pointer text-sm font-normal text-[#596154]"
                  >
                    Keep me signed in
                  </Label>
                </div>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                disabled={loading}
                className="group h-12 w-full cursor-pointer rounded-full bg-[#20322a] text-sm font-semibold text-white transition-all hover:bg-[#3e5743] focus-visible:ring-[#577941]/40 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    <span>Sign in</span>
                    <ArrowRight className="ml-1.5 size-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </Button>
            </form>

            {/* Sign Up link */}
            <div className="mt-7 border-t border-[#e9ece4] pt-6 text-center text-sm text-[#596154]">
              Don&apos;t have an account?{" "}
              <Link
                href="/auth/signup"
                className="font-semibold text-[#1d2c26] underline decoration-[#a7bf8a] underline-offset-4 transition-colors hover:text-[#405637] hover:decoration-[#405637]"
              >
                Create account
              </Link>
            </div>

            {/* Legal */}
            <p className="mt-5 text-center text-xs leading-5 text-[#74796f]">
              By continuing, you agree to our{" "}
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
