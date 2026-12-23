import Link from "next/link";

const footerLinks = [
  { href: "/privacy-policy", label: "Privacy policy" },
  { href: "/terms-and-conditions", label: "Terms & conditions" },
  { href: "/risk-disclosure", label: "Risk disclosure" },
];

export function SiteFooter() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 font-bold text-gold">PV</span>
              <span className="text-lg font-bold">PrimeVest</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/65">
              Invest Smart. Build Tomorrow. Clear investment information for Kenya.
            </p>
          </div>
          <div>
            <h2 className="font-semibold">Explore</h2>
            <ul className="mt-4 space-y-3 text-sm text-white/65">
              <li><Link className="hover:text-white" href="/about">About us</Link></li>
              <li><Link className="hover:text-white" href="/how-it-works">How it works</Link></li>
              <li><Link className="hover:text-white" href="/investment-opportunities">Investment products</Link></li>
              <li><Link className="hover:text-white" href="/contact">Contact us</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold">Important information</h2>
            <ul className="mt-4 space-y-3 text-sm text-white/65">
              {footerLinks.map(({ href, label }) => (
                <li key={href}><Link className="hover:text-white" href={href}>{label}</Link></li>
              ))}
              <li><Link className="hover:text-white" href="/register">Create account</Link></li>
              <li><Link className="hover:text-white" href="/login">Sign in</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-white/15 pt-5 text-xs text-white/55">
          <p>Investments involve risk. Values can fall as well as rise, and you may get back less than you invest.</p>
          <p className="mt-3">Product availability is subject to published terms and applicable eligibility requirements.</p>
        </div>
        <p className="mt-4 text-xs text-white/40">PrimeVest · Invest Smart. Build Tomorrow.</p>
      </div>
    </footer>
  );
}
