"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authService } from "@/services/AuthService";

type Step = 1 | 2 | 3;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPasswordPage() {
  const router = useRouter();

  const [step, setStep] = useState<Step>(1);
  const [email, setEmail] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  async function handleSendCode(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);

    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const result = await authService.forgotPassword(trimmed);
      if (result.ok) {
        setInfoMessage(
          result.message || "A 6-digit verification code has been sent to your email.",
        );
        setStep(2);
      } else {
        setError(
          result.message || "No account found with that email address.",
        );
      }
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyCode(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);

    const trimmed = resetCode.trim();
    if (trimmed.length < 4) {
      setError("Please enter the verification code sent to your email.");
      return;
    }

    setLoading(true);
    try {
      const result = await authService.verifyResetCode(trimmed);
      if (result.ok) {
        setInfoMessage("Code verified! Now choose a new password.");
        setStep(3);
      } else {
        setError(result.message || "Invalid or expired verification code.");
      }
    } catch {
      setError("Could not verify code right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleResetPassword(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);

    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const result = await authService.resetPassword(email.trim(), newPassword);
      if (result.ok) {
        setInfoMessage("Password updated! Redirecting you to Sign In...");
        setTimeout(() => {
          router.push("/auth/signin");
        }, 1200);
      } else {
        setError(result.message || "Could not reset password. Please try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const steps = [
    { num: 1, label: "Email" },
    { num: 2, label: "Verify code" },
    { num: 3, label: "New password" },
  ];

  return (
    <main
      id="main-content"
      className="relative flex min-h-[calc(100vh-140px)] items-center justify-center bg-[#fafaf8] px-4 py-10 text-[#192321] dark:bg-[#111916] dark:text-[#eef2ea] sm:px-6 sm:py-14 lg:px-8"
    >
      <div className="mx-auto w-full max-w-5xl">
        <div className="animate-fade-up grid overflow-hidden rounded-[28px] border border-[#e2e5dc] bg-white shadow-[0_20px_60px_-28px_rgba(29,44,38,0.18)] dark:border-[#2a3a32] dark:bg-[#192420] lg:grid-cols-[0.95fr_1.05fr]">
          {/* Editorial Brand Panel */}
          <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#1d2c26] p-10 text-white lg:flex lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full border border-[#3d5444]/60"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -left-20 size-96 rounded-full border border-[#3d5444]/60"
            />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#d0ed98]">
                <ShieldCheck className="size-3.5" />
                ACCOUNT RECOVERY
              </div>

              <h2 className="mt-8 text-4xl font-semibold leading-[1.08] tracking-[-0.04em]">
                Back into your
                <br />
                account in{" "}
                <span className="font-serif font-normal italic text-[#d0ed98]">
                  seconds.
                </span>
              </h2>

              <p className="mt-4 max-w-sm text-sm leading-6 text-[#bac8be]">
                Follow three quick steps to verify your email and safely set a
                new password for your TechMart account.
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-[#9cb0a1]">
              <span>Protected recovery flow</span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                <span className="flex size-6 items-center justify-center rounded-md bg-[#d0ed98] text-[#1d2c26]">
                  <Zap className="size-3.5" fill="currentColor" />
                </span>
                techmart.
              </span>
            </div>
          </aside>

          {/* Interactive Recovery Form */}
          <section className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
            {/* Stepper */}
            <ol
              aria-label="Password recovery progress"
              className="mb-7 flex items-center text-xs font-medium"
            >
              {steps.map((s, idx) => (
                <li
                  key={s.num}
                  aria-current={step === s.num ? "step" : undefined}
                  className="flex items-center gap-1.5 text-[#677163] aria-current:font-semibold aria-current:text-[#1d2c26] dark:text-[#98a69a] dark:aria-current:text-[#eef2ea]"
                >
                  {idx > 0 && (
                    <span className="mx-2 h-px w-5 bg-[#d7ded3] dark:bg-[#2a3a32] sm:w-8" />
                  )}
                  <span
                    className={`grid size-6 place-items-center rounded-full text-[11px] font-bold ${
                      step > s.num
                        ? "bg-[#d1f391] text-[#1d2c26]"
                        : step === s.num
                          ? "bg-[#1d2c26] text-white dark:bg-[#d0ed98] dark:text-[#14201b]"
                          : "border border-[#d7ded3] dark:border-[#2a3a32]"
                    }`}
                  >
                    {step > s.num ? <Check className="size-3.5" /> : s.num}
                  </span>
                  <span className="hidden sm:inline">{s.label}</span>
                </li>
              ))}
            </ol>

            <div className="mb-6 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5c754b] dark:text-[#a8d46f]">
                Step {step} of 3
              </p>
              <h1 className="text-3xl font-semibold tracking-[-0.04em] text-[#192321] dark:text-[#eef2ea]">
                {step === 1 && "Forgot your password?"}
                {step === 2 && "Enter verification code"}
                {step === 3 && "Set a new password"}
              </h1>
              <p className="text-sm leading-6 text-[#596154] dark:text-[#a5b2a6]">
                {step === 1 &&
                  "Enter the email linked to your account and we'll send you a reset code."}
                {step === 2 &&
                  `We sent a reset code to ${email}. Enter it below to continue.`}
                {step === 3 &&
                  "Choose a strong new password you haven't used before."}
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-5 flex gap-3 rounded-2xl border border-rose-200 bg-rose-50/90 p-4 text-sm text-rose-800 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300"
              >
                <AlertCircle className="mt-0.5 size-4 shrink-0" />
                <p className="text-xs leading-5 font-medium">{error}</p>
              </div>
            )}

            {infoMessage && (
              <div
                role="status"
                className="mb-5 flex gap-3 rounded-2xl border border-[#b7d397] bg-[#f0f5e8] p-4 text-sm text-[#1d2c26] dark:border-[#324a3c] dark:bg-[#24352d] dark:text-[#d0ed98]"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#577941] dark:text-[#d0ed98]" />
                <p className="text-xs leading-5 font-medium">{infoMessage}</p>
              </div>
            )}

            {/* Step 1: Request Code */}
            {step === 1 && (
              <form onSubmit={handleSendCode} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="reset-email">Email address</Label>
                  <div className="relative">
                    <Mail
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#74796f]"
                    />
                    <Input
                      id="reset-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      autoComplete="email"
                      className="h-12 rounded-xl border-[#d9dfd3] bg-[#fafaf8] pr-4 pl-10 text-sm focus-visible:border-[#577941] focus-visible:bg-white dark:border-[#2a3a32] dark:bg-[#111916]"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="group h-12 w-full rounded-full bg-[#20322a] text-sm font-semibold text-white hover:bg-[#3e5743] dark:bg-[#d0ed98] dark:text-[#14201b] dark:hover:bg-[#e2f7bb]"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      Sending code...
                    </>
                  ) : (
                    <>
                      Send reset code
                      <ArrowRight className="ml-1.5 size-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </Button>
              </form>
            )}

            {/* Step 2: Verify Code */}
            {step === 2 && (
              <form onSubmit={handleVerifyCode} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="reset-code">Reset code</Label>
                  <div className="relative">
                    <KeyRound
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#74796f]"
                    />
                    <Input
                      id="reset-code"
                      type="text"
                      inputMode="numeric"
                      required
                      value={resetCode}
                      onChange={(e) => setResetCode(e.target.value)}
                      placeholder="Enter code (e.g. 123456)"
                      className="h-12 rounded-xl border-[#d9dfd3] bg-[#fafaf8] pr-4 pl-10 text-sm tracking-widest focus-visible:border-[#577941] focus-visible:bg-white dark:border-[#2a3a32] dark:bg-[#111916]"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="group h-12 w-full rounded-full bg-[#20322a] text-sm font-semibold text-white hover:bg-[#3e5743] dark:bg-[#d0ed98] dark:text-[#14201b] dark:hover:bg-[#e2f7bb]"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      Verify code
                      <ArrowRight className="ml-1.5 size-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </Button>

                <button
                  type="button"
                  onClick={() => {
                    setError(null);
                    setInfoMessage(null);
                    setStep(1);
                  }}
                  className="w-full text-center text-xs font-medium text-[#596154] underline-offset-2 hover:text-[#1d2c26] hover:underline dark:text-[#a5b2a6]"
                >
                  Use a different email address
                </button>
              </form>
            )}

            {/* Step 3: Set New Password */}
            {step === 3 && (
              <form onSubmit={handleResetPassword} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="new-password">New password</Label>
                  <div className="relative">
                    <LockKeyhole
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#74796f]"
                    />
                    <Input
                      id="new-password"
                      type={showPassword ? "text" : "password"}
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      autoComplete="new-password"
                      className="h-12 rounded-xl border-[#d9dfd3] bg-[#fafaf8] pr-12 pl-10 text-sm focus-visible:border-[#577941] focus-visible:bg-white dark:border-[#2a3a32] dark:bg-[#111916]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((p) => !p)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#596154] hover:bg-[#e9efdf] dark:text-[#a5b2a6]"
                    >
                      {showPassword ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirm-new-password">Confirm new password</Label>
                  <div className="relative">
                    <LockKeyhole
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#74796f]"
                    />
                    <Input
                      id="confirm-new-password"
                      type={showPassword ? "text" : "password"}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter your new password"
                      autoComplete="new-password"
                      className="h-12 rounded-xl border-[#d9dfd3] bg-[#fafaf8] pr-4 pl-10 text-sm focus-visible:border-[#577941] focus-visible:bg-white dark:border-[#2a3a32] dark:bg-[#111916]"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="group h-12 w-full rounded-full bg-[#20322a] text-sm font-semibold text-white hover:bg-[#3e5743] dark:bg-[#d0ed98] dark:text-[#14201b] dark:hover:bg-[#e2f7bb]"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      Updating password...
                    </>
                  ) : (
                    <>
                      Update password
                      <ArrowRight className="ml-1.5 size-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </Button>
              </form>
            )}

            <div className="mt-7 border-t border-[#e9ece4] pt-5 text-center dark:border-[#2a3a32]">
              <Link
                href="/auth/signin"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1d2c26] hover:text-[#405637] dark:text-[#d0ed98]"
              >
                <ArrowLeft className="size-4" />
                Back to Sign in
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
