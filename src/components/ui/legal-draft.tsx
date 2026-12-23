import { AlertTriangle } from "lucide-react";
import { PageIntro } from "@/components/ui/page-intro";

type LegalSection = {
  title: string;
  body: string;
};

type LegalDraftProps = {
  eyebrow: string;
  title: string;
  description: string;
  sections: LegalSection[];
};

export function LegalDraft({ eyebrow, title, description, sections }: LegalDraftProps) {
  return (
    <main id="main-content" className="flex-1">
      <PageIntro eyebrow={eyebrow} title={title} description={description} />
      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 lg:px-12">
        <aside className="flex gap-4 rounded-2xl border border-gold/60 bg-gold/15 p-5 text-navy" aria-label="Draft legal notice">
          <AlertTriangle className="mt-0.5 shrink-0 text-navy" size={22} aria-hidden="true" />
          <div>
            <p className="font-bold">DRAFT — qualified lawyer review required</p>
            <p className="mt-1 text-sm leading-6 text-navy/75">
              This placeholder is not legal advice and must be reviewed and approved by a qualified Kenyan lawyer before publication or use.
            </p>
          </div>
        </aside>
        <div className="mt-10 space-y-9">
          {sections.map(({ title: sectionTitle, body }) => (
            <section key={sectionTitle}>
              <h2 className="text-xl font-semibold text-navy">{sectionTitle}</h2>
              <p className="mt-3 leading-7 text-navy/70">{body}</p>
            </section>
          ))}
        </div>
        <p className="mt-12 border-t border-navy/10 pt-5 text-sm text-navy/55">
          Internal legal draft. Do not rely on this page until approved for publication.
        </p>
      </div>
    </main>
  );
}
