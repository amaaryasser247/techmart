import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | TechMart",
  description: "Learn how TechMart handles and protects your data.",
};

const sections = [
  {
    title: "1. Information We Collect",
    body: "When you sign up or place an order, we collect your name, email address, phone number, and delivery address solely to process orders and personalize your account.",
  },
  {
    title: "2. How We Use Your Data",
    body: "Your data is used to authenticate your session, save your cart and wishlist across devices, process payments, and keep you updated on your order delivery status.",
  },
  {
    title: "3. Payment Security",
    body: "Online card payments are processed through encrypted third-party payment gateways. TechMart never stores raw credit or debit card numbers.",
  },
  {
    title: "4. Cookies & Local Storage",
    body: "We use secure HTTP cookies to keep you signed in and local storage to remember lightweight UI preferences such as your light or dark theme choice.",
  },
  {
    title: "5. Your Control",
    body: "You can update your profile details, change your password, or sign out at any time directly from your TechMart account.",
  },
];

export default function PrivacyPage() {
  return (
    <main
      id="main-content"
      className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14 lg:px-12"
    >
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#596154] transition-colors hover:text-[#1d2c26] dark:text-[#a5b2a6] dark:hover:text-[#d0ed98]"
      >
        <ArrowLeft className="size-4" />
        Back home
      </Link>

      <article className="animate-fade-up rounded-[28px] border border-[#e2e5dc] bg-white p-6 shadow-[0_18px_48px_-28px_rgba(29,44,38,0.16)] dark:border-[#2a3a32] dark:bg-[#192420] sm:p-10">
        <header className="mb-8 flex items-center gap-4 border-b border-[#e9ece4] pb-6 dark:border-[#2a3a32]">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#1d2c26] text-[#d0ed98] dark:bg-[#d0ed98] dark:text-[#14201b]">
            <ShieldCheck className="size-6" />
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5c754b] dark:text-[#a8d46f]">
              Your Privacy
            </p>
            <h1 className="text-3xl font-semibold tracking-[-0.04em] text-[#192321] dark:text-[#eef2ea]">
              Privacy Policy<span className="text-[#63893d] dark:text-[#d0ed98]">.</span>
            </h1>
          </div>
        </header>

        <div className="space-y-6">
          {sections.map((section) => (
            <section key={section.title} className="space-y-2">
              <h2 className="text-lg font-semibold text-[#192321] dark:text-[#eef2ea]">
                {section.title}
              </h2>
              <p className="text-sm leading-7 text-[#596154] dark:text-[#b4c0b5]">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
