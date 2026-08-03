import { FileText } from "lucide-react";
import { LegalLayout, LegalSection } from "@/components/layout/LegalLayout";

export function Terms() {
  return (
    <LegalLayout title="Terms & Conditions" updated="21 July 2026" icon={FileText}>
      <LegalSection heading="1. Acceptance of Terms">
        <p>
          By accessing or using CanteenHub ("the Platform"), you agree to be bound by these Terms &
          Conditions. If you do not agree with any part of these terms, please do not use the
          Platform. CanteenHub is a campus food-ordering service that lets students and staff browse
          canteen menus, place orders, and track pickup tokens.
        </p>
      </LegalSection>

      <LegalSection heading="2. Eligibility & Account Registration">
        <p>
          You must be a registered student, faculty member, or staff of the affiliated campus to use
          CanteenHub. You are responsible for maintaining the confidentiality of your login
          credentials and for all activity that occurs under your account.
        </p>
      </LegalSection>

      <LegalSection heading="3. Orders & Payments">
        <p>
          All orders placed through the Platform are subject to acceptance and availability at the
          respective canteen. Prices displayed include applicable taxes unless stated otherwise.
          Payment must be completed at the time of placing the order through the supported payment
          methods shown at checkout.
        </p>
      </LegalSection>

      <LegalSection heading="4. Order Modifications & Cancellations">
        <p>
          Once an order has been placed and accepted by the canteen, it cannot be modified. Orders
          may be cancelled only within the window described in our Refund & Cancellation Policy.
        </p>
      </LegalSection>

      <LegalSection heading="5. User Conduct">
        <p>
          You agree not to misuse the Platform, including placing fraudulent orders, attempting to
          disrupt the service, or interfering with other users' access. CanteenHub reserves the
          right to suspend accounts found in violation of these terms.
        </p>
      </LegalSection>

      <LegalSection heading="6. Limitation of Liability">
        <p>
          CanteenHub acts as a facilitator between students and campus canteens. We are not liable
          for delays, food quality issues, or unavailability of items caused by the canteen vendor,
          except as required by applicable law.
        </p>
      </LegalSection>

      <LegalSection heading="7. Changes to These Terms">
        <p>
          We may update these Terms & Conditions from time to time. Continued use of the Platform
          after changes are posted constitutes your acceptance of the revised terms.
        </p>
      </LegalSection>

      <LegalSection heading="8. Contact">
        <p>
          For questions about these Terms, please reach out through our Contact Us page or Help
          Center.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
