import type { Metadata } from "next";
import { LegalDraft } from "@/components/ui/legal-draft";

export const metadata: Metadata = {
  title: "Risk disclosure (draft)",
  description: "Draft risk disclosure requiring review by qualified Kenyan counsel.",
};

export default function RiskDisclosurePage() {
  return (
    <LegalDraft
      eyebrow="Legal · Draft"
      title="Risk disclosure"
      description="General risk information. Review the current product documents and obtain independent advice where appropriate."
      sections={[
        {
          title: "Capital at risk",
          body: "Investments involve risk. The value of an investment and any income from it can fall as well as rise, and an investor may receive less than the amount invested or lose the full amount.",
        },
        {
          title: "No return guarantees",
          body: "No return is guaranteed. Past performance is not a reliable indicator of future results. Any performance information must be accurate, supported by authorised records and accompanied by its applicable methodology and risk disclosures.",
        },
        {
          title: "Product-specific risks",
          body: "Each investment has product-specific risks, fees, liquidity conditions and eligibility requirements. Read the current product information before making a decision.",
        },
        {
          title: "Get independent advice",
          body: "Consider your objectives, financial circumstances, time horizon and ability to bear loss. Seek guidance from an appropriately qualified professional and verify the status of any real provider and product independently.",
        },
        {
          title: "Legal review",
          body: "This draft is not a complete disclosure for any real product or service. It must be reviewed by a qualified Kenyan lawyer before publication or use.",
        },
      ]}
    />
  );
}
