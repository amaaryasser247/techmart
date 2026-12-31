import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export const metadata = {
  title: "Terms of Service | TechMart",
  description: "Read TechMart's Terms of Service.",
};

const sections = [
  {
    title: "1. Using TechMart",
    body: "By creating an account or placing an order on TechMart, you confirm that the details you provide are accurate and that you are responsible for keeping your account credentials secure.",
  },
  {
    title: "2. Orders & Pricing",
    body: "All product prices are displayed in Egyptian Pounds (EGP). Orders are confirmed once payment succeeds online or when your Cash on Delivery request is accepted.",
  },
  {
    title: "3. Shipping & Returns",
    body: "Standard delivery timelines depend on your city and carrier availability. Eligible unused items may be returned in their original packaging within 14 days of delivery.",
  },
  {
    title: "4. Reviews & Community Content",
    body: "Product reviews should reflect honest personal experience. TechMart reserves the right to remove spam, offensive language, or misleading reviews.",
  },
  {
    title: "5. Updates to These Terms",
    body: "We may update these terms occasionally to reflect product improvements or regulatory changes. Continued use of TechMart constitutes acceptance of the latest version.",
  },
];

export default function TermsPage() {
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
            <FileText className="size-6" />
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5c754b] dark:text-[#a8d46f]">
              Legal
            </p>
            <h1 className="text-3xl font-semibold tracking-[-0.04em] text-[#192321] dark:text-[#eef2ea]">
              Terms of Service<span className="text-[#63893d] dark:text-[#d0ed98]">.</span>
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
