import { AlertTriangle } from "lucide-react";
import { LegalLayout, LegalSection } from "@/components/layout/LegalLayout";

export function Disclaimer() {
  return (
    <LegalLayout title="Disclaimer" updated="21 July 2026" icon={AlertTriangle}>
      <LegalSection heading="1. General Information">
        <p>
          The information provided on CanteenHub, including menus, prices, and preparation times, is
          for general informational purposes and is provided by individual campus canteens. While we
          strive to keep this information accurate and up to date, we make no warranties about its
          completeness or accuracy.
        </p>
      </LegalSection>

      <LegalSection heading="2. Food Allergies & Dietary Information">
        <p>
          Menu descriptions may not list every ingredient. If you have food allergies or dietary
          restrictions, please confirm directly with the canteen counter before ordering.
          CanteenHub is not responsible for adverse reactions arising from undisclosed ingredients.
        </p>
      </LegalSection>

      <LegalSection heading="3. Third-Party Vendors">
        <p>
          CanteenHub facilitates ordering from independently operated campus canteens. We are not
          responsible for the acts or omissions of these vendors, including food quality, hygiene, or
          pricing accuracy.
        </p>
      </LegalSection>

      <LegalSection heading="4. Service Availability">
        <p>
          We do not guarantee uninterrupted or error-free access to the Platform and are not liable
          for losses resulting from downtime, technical issues, or maintenance.
        </p>
      </LegalSection>

      <LegalSection heading="5. External Links">
        <p>
          Any external links provided within the Platform are for convenience only. CanteenHub does
          not endorse and is not responsible for the content of external sites.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
