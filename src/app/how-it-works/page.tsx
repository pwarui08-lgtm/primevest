import type { Metadata } from "next";
import { BookOpen, ClipboardList, Compass, MessageCircleQuestion } from "lucide-react";
import { PageIntro } from "@/components/ui/page-intro";

export const metadata: Metadata = {
  title: "How it works",
  description: "Understand how to review investment product information and account requirements.",
};

const steps = [
  {
    number: "01",
    icon: BookOpen,
    title: "Review available products",
    body: "Read the information published by authorised PrimeVest administrators. If no products are available, the catalogue will show an empty state.",
  },
  {
    number: "02",
    icon: Compass,
    title: "Understand eligibility and access",
    body: "Review the product's terms, eligibility requirements, withdrawal conditions and relevant disclosures.",
  },
  {
    number: "03",
    icon: ClipboardList,
    title: "Consider the risks",
    body: "Investment values can rise or fall. Consider whether a product is suitable for your circumstances and ability to bear loss.",
  },
  {
    number: "04",
    icon: MessageCircleQuestion,
    title: "Ask for qualified guidance",
    body: "For personal recommendations, speak with an appropriately qualified financial adviser who understands your circumstances.",
  },
];

export default function HowItWorksPage() {
  return (
    <main id="main-content" className="flex-1">
      <PageIntro
        eyebrow="How it works"
        title="Review the details before you decide."
        description="Use PrimeVest to review published investment information and your account requirements. No investment return is guaranteed."
      />
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-5 md:grid-cols-2">
          {steps.map(({ number, icon: Icon, title, body }) => (
            <article key={number} className="rounded-3xl bg-cloud p-7 sm:p-9">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold tracking-widest text-royal">{number}</span>
                <Icon className="text-royal" size={24} aria-hidden="true" />
              </div>
              <h2 className="mt-7 text-xl font-semibold text-navy">{title}</h2>
              <p className="mt-3 leading-7 text-navy/70">{body}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="learning" className="scroll-mt-24 bg-navy px-5 py-16 text-white sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-cyan">Investment risks</p>
          <h2 className="mt-3 text-3xl font-semibold">Understand what can change</h2>
          <dl className="mt-9 space-y-7">
            <div>
              <dt className="font-semibold">Risk and uncertainty</dt>
              <dd className="mt-2 leading-7 text-white/70">Investment values and income may fall as well as rise. You may lose some or all of your capital. Past performance is not a reliable indicator of future results.</dd>
            </div>
            <div>
              <dt className="font-semibold">Time horizon and access</dt>
              <dd className="mt-2 leading-7 text-white/70">Some products may limit when funds can be accessed or impose fees and conditions. Check the current product documents before deciding.</dd>
            </div>
            <div>
              <dt className="font-semibold">Diversification</dt>
              <dd className="mt-2 leading-7 text-white/70">Diversification may spread exposure, but it does not eliminate risk or guarantee a positive outcome.</dd>
            </div>
          </dl>
          <p className="mt-9 border-t border-white/15 pt-5 text-sm leading-6 text-white/60">
            This information is general and does not constitute personal financial advice or a recommendation to buy, sell or hold an investment.
          </p>
        </div>
      </section>
    </main>
  );
}
