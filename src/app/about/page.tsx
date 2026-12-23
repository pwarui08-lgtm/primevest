import type { Metadata } from "next";
import { BookOpenCheck, HeartHandshake, ShieldCheck } from "lucide-react";
import { PageIntro } from "@/components/ui/page-intro";

export const metadata: Metadata = {
  title: "About us",
  description: "Learn about PrimeVest's approach to investment information and account access in Kenya.",
};

const principles = [
  {
    icon: BookOpenCheck,
    title: "Information before decisions",
    body: "Make product terms, access conditions and material risks easier to review.",
  },
  {
    icon: ShieldCheck,
    title: "Careful account access",
    body: "Use individual accounts and access controls to protect customer information.",
  },
  {
    icon: HeartHandshake,
    title: "Respect every customer",
    body: "Avoid pressure and unsupported claims. Make important conditions clear.",
  },
];

export default function AboutPage() {
  return (
    <main id="main-content" className="flex-1">
      <PageIntro
        eyebrow="About PrimeVest"
        title="A clear way to explore investment information."
        description="PrimeVest is focused on helping customers in Kenya review published investment products, understand associated risks and access account tools."
      />
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-semibold text-navy">Our approach</h2>
          <p className="mt-4 leading-8 text-navy/70">
            Important financial choices deserve clear information. PrimeVest presents product information entered by authorised administrators and encourages customers to understand the terms and risks before making decisions.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {principles.map(({ icon: Icon, title, body }) => (
            <article key={title} className="rounded-3xl border border-navy/10 p-7">
              <Icon size={25} className="text-royal" aria-hidden="true" />
              <h3 className="mt-5 text-lg font-semibold text-navy">{title}</h3>
              <p className="mt-3 leading-7 text-navy/65">{body}</p>
            </article>
          ))}
        </div>
        <p className="mt-10 rounded-2xl bg-cloud p-5 leading-7 text-navy/75">
          Investment products involve risk. Values can change, and you may get back less than you invest. No return is guaranteed. Nothing on this website is personalised financial advice.
        </p>
      </section>
    </main>
  );
}
