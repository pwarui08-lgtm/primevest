import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  BookOpen,
  CircleHelp,
  Eye,
  ShieldCheck,
} from "lucide-react";
import { ProductCatalog } from "@/components/products/product-catalog";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Invest Smart. Build Tomorrow.",
  description:
    "Explore investment products available through PrimeVest in Kenya, with clear product information and risk disclosures.",
};

const principles = [
  {
    icon: BookOpen,
    title: "Understand before deciding",
    body: "Read about investment terms and risks before making financial decisions.",
  },
  {
    icon: Eye,
    title: "See published product details",
    body: "Only products published by an authorised PrimeVest administrator appear in the catalogue.",
  },
  {
    icon: ShieldCheck,
    title: "Account access is protected",
    body: "Create an account to access features as they become available to eligible customers.",
  },
];

const faqItems = [
  {
    question: "Are investment returns guaranteed?",
    answer:
      "No. Investment values can fall as well as rise, and you may get back less than you invest. Read the applicable product documents and risk disclosures before making a decision.",
  },
  {
    question: "Where do product details come from?",
    answer:
      "Published product information is loaded from PrimeVest's investment catalogue. No products appear until authorised administrators publish their records.",
  },
  {
    question: "Can I deposit or invest now?",
    answer:
      "Deposits, investments and withdrawals are not yet available. These actions will remain disabled until the required licensing and payment-provider approvals are in place.",
  },
  {
    question: "Is this personal financial advice?",
    answer:
      "No. Website information is general and does not consider your personal circumstances. Consider speaking with a qualified financial adviser before making investment decisions.",
  },
];

export default function Home() {
  return (
    <main id="main-content" className="flex-1">
      <section className="relative overflow-hidden bg-navy text-white">
        <div aria-hidden="true" className="absolute -right-36 -top-32 h-[28rem] w-[28rem] rounded-full border border-white/10 sm:h-[38rem] sm:w-[38rem]" />
        <div aria-hidden="true" className="absolute right-8 top-12 h-72 w-72 rounded-full border border-cyan/20 sm:right-24 sm:top-16 sm:h-96 sm:w-96" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-12 lg:py-32">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-cyan">
              Investment information for Kenya
            </p>
            <h1 className="mt-7 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Invest Smart.
              <span className="mt-2 block text-cyan">Build Tomorrow.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">
              Explore published investment products, understand their risks and access your account securely.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/investment-opportunities" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3 font-semibold text-navy transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                View investment products <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/how-it-works" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/25 px-6 py-3 font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                How it works
              </Link>
            </div>
            <p className="mt-5 text-sm text-white/60">
              Investing involves risk. Returns are not guaranteed. You may lose some or all of your investment.
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-cyan/30 via-royal/20 to-gold/20 blur-2xl" aria-hidden="true" />
            <div className="relative rounded-[1.75rem] border border-white/15 bg-white p-7 text-navy shadow-2xl sm:p-9">
              <p className="text-sm font-semibold text-royal">PRIMEVEST</p>
              <h2 className="mt-3 text-2xl font-semibold">A clearer view of your choices</h2>
              <p className="mt-4 leading-7 text-navy/70">
                Review the information that matters: product terms, access conditions and risk disclosures.
              </p>
              <div className="mt-7 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-cloud p-4">
                  <p className="text-xs text-navy/60">Region</p>
                  <p className="mt-1 font-semibold">Kenya</p>
                </div>
                <div className="rounded-xl bg-cloud p-4">
                  <p className="text-xs text-navy/60">Currency</p>
                  <p className="mt-1 font-semibold">KES</p>
                </div>
              </div>
              <p className="mt-5 text-xs leading-5 text-navy/55">
                No investment or payment action is available until the required approvals are in place.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="introduction" className="scroll-mt-24 px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow="PrimeVest" title="Investment information, with clarity." />
            <p className="mt-6 max-w-xl leading-7 text-navy/70">
              PrimeVest is designed to help customers understand available investment products, review the associated risks and manage their account through clear, secure tools.
            </p>
            <Link href="/about" className="mt-7 inline-flex items-center gap-2 font-semibold text-royal hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal">
              About PrimeVest <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-cloud p-7 sm:col-span-2">
              <h3 className="text-xl font-semibold">Information before action</h3>
              <p className="mt-3 leading-7 text-navy/70">Review the product information and risk disclosures before making an investment decision.</p>
            </div>
            <div className="rounded-3xl border border-navy/10 p-6">
              <ShieldCheck className="text-success" size={23} aria-hidden="true" />
              <h3 className="mt-4 font-semibold">Account protection</h3>
              <p className="mt-2 text-sm leading-6 text-navy/65">Access to customer information is protected by account-level controls.</p>
            </div>
            <div className="rounded-3xl border border-navy/10 p-6">
              <CircleHelp className="text-royal" size={23} aria-hidden="true" />
              <h3 className="mt-4 font-semibold">Clear risk details</h3>
              <p className="mt-2 text-sm leading-6 text-navy/65">Investment values can change. Understand the risks before deciding.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cloud px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="How it works" title="A considered path to investing" description="Review the available information at each step. No return is guaranteed, and investment decisions remain your responsibility." />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              ["01", "Review products", "Read published product terms, access details and risks."],
              ["02", "Understand eligibility", "Check the relevant eligibility and account requirements."],
              ["03", "Make an informed choice", "Consider your goals and seek professional advice where appropriate."],
            ].map(([number, title, body]) => (
              <article key={number} className="rounded-3xl bg-white p-7 shadow-sm">
                <p className="text-sm font-bold tracking-widest text-royal">{number}</p>
                <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-7 text-navy/65">{body}</p>
              </article>
            ))}
          </div>
          <Link href="/how-it-works" className="mt-8 inline-flex items-center gap-2 font-semibold text-royal hover:text-navy">
            Learn how it works <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Investment products · KES" title="Published opportunities" description="Products are displayed from PrimeVest's authorised investment catalogue. Product terms and risks are set by authorised administrators." />
          <div className="mt-10">
            <Suspense fallback={<p className="rounded-2xl bg-cloud p-6 text-navy/65">Loading published products…</p>}>
              <ProductCatalog limit={3} />
            </Suspense>
          </div>
          <Link href="/investment-opportunities" className="mt-7 inline-flex items-center gap-2 font-semibold text-royal hover:text-navy">
            View all products <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="bg-navy px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Our principles" title="Built around informed decisions" light />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {principles.map(({ icon: Icon, title, body }) => (
              <article key={title} className="rounded-3xl border border-white/15 bg-white/5 p-7">
                <Icon size={23} className="text-cyan" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-3 leading-7 text-white/70">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cloud px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-4xl">
          <SectionHeading eyebrow="Frequently asked" title="Questions about investing" />
          <div className="mt-10 divide-y divide-navy/10">
            {faqItems.map(({ question, answer }) => (
              <details key={question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold focus-visible:outline-2 focus-visible:outline-royal">
                  {question}
                  <span className="text-royal transition group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="max-w-3xl pt-4 leading-7 text-navy/70">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
