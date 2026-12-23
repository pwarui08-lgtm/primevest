import type { Metadata } from "next";
import { LegalDraft } from "@/components/ui/legal-draft";

export const metadata: Metadata = {
  title: "Terms and conditions (draft)",
  description: "Draft terms placeholder requiring review by qualified Kenyan counsel.",
};

export default function TermsAndConditionsPage() {
  return (
    <LegalDraft
      eyebrow="Legal · Draft"
      title="Terms and conditions"
      description="Draft terms for PrimeVest. A qualified Kenyan lawyer must review and approve this document before publication."
      sections={[
        {
          title: "Account access",
          body: "Account registration requires accurate information and email verification. Users are responsible for keeping credentials confidential and promptly reporting suspected unauthorised access.",
        },
        {
          title: "Products and risk",
          body: "Only products published by authorised PrimeVest administrators may be displayed. Product-specific terms and risks apply. Investment values may fall as well as rise, and returns are not guaranteed.",
        },
        {
          title: "Availability of financial actions",
          body: "Deposits, investments and withdrawals are not available until the owner enables them after the required licensing and payment-provider approvals. No user may bypass server-side availability controls.",
        },
        {
          title: "No personalised advice",
          body: "General information on this website is not tailored to your objectives or financial circumstances and is not personal financial, investment, tax or legal advice.",
        },
        {
          title: "Review before use",
          body: "These draft terms must be adapted to the final operator, products, services and applicable legal requirements, and approved by a qualified Kenyan lawyer before publication.",
        },
      ]}
    />
  );
}
