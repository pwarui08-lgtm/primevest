import type { Metadata } from "next";
import { LegalDraft } from "@/components/ui/legal-draft";

export const metadata: Metadata = {
  title: "Privacy policy (draft)",
  description: "Draft privacy policy placeholder requiring review by qualified Kenyan counsel.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalDraft
      eyebrow="Legal · Draft"
      title="Privacy policy"
      description="A draft privacy notice for PrimeVest. It is not approved for publication."
      sections={[
        {
          title: "Information collected",
          body: "Account registration submits your first name, last name, phone number and email address to Supabase Auth and stores profile details in PrimeVest's database. Passwords are processed by Supabase Auth and are not stored in the profiles table. Confirm the final data flows and hosting locations before publishing this notice.",
        },
        {
          title: "How information is used",
          body: "Account information supports account creation, email verification, sign-in, password recovery and customer profile display. Any additional uses, lawful bases, retention periods, data recipients and cross-border transfers must be determined and verified by the operator before publication.",
        },
        {
          title: "Sessions and service providers",
          body: "Authentication sessions use secure server-managed cookies. Supabase and the application's hosting provider may process information to provide the service. Confirm the applicable provider terms, security settings and data locations before launch.",
        },
        {
          title: "Your rights and contact",
          body: "The operator must provide accurate information about applicable data-protection rights, how to exercise them, retention and deletion, and verified privacy contact details. These details are not yet finalised.",
        },
      ]}
    />
  );
}
