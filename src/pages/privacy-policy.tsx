import { ShieldCheck } from "lucide-react";
import { LegalLayout, LegalSection } from "@/components/layout/LegalLayout";

export function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy" updated="21 July 2026" icon={ShieldCheck}>
      <LegalSection heading="1. Information We Collect">
        <p>
          We collect information you provide directly, such as your name, email address, college ID,
          phone number, and delivery address when you create an account or place an order. We also
          collect order history and preferences to improve your experience.
        </p>
      </LegalSection>

      <LegalSection heading="2. How We Use Your Information">
        <p>
          Your information is used to process orders, generate pickup tokens, send order updates,
          respond to support requests, and improve our menus and recommendations. We do not sell
          your personal data to third parties.
        </p>
      </LegalSection>

      <LegalSection heading="3. Data Storage & Security">
        <p>
          We take reasonable technical and organizational measures to protect your data from
          unauthorized access, alteration, or disclosure. Data is stored securely and access is
          restricted to authorized personnel only.
        </p>
      </LegalSection>

      <LegalSection heading="4. Sharing of Information">
        <p>
          We share order details with the relevant canteen vendor solely to fulfil your order. We
          may also disclose information where required by law or to protect the rights and safety of
          our users and platform.
        </p>
      </LegalSection>

      <LegalSection heading="5. Cookies">
        <p>
          CanteenHub uses cookies and similar technologies to keep you signed in and remember your
          cart. See our Cookie Policy for more details.
        </p>
      </LegalSection>

      <LegalSection heading="6. Your Rights">
        <p>
          You may access, update, or request deletion of your personal information at any time from
          your Profile page, or by contacting us through the Help Center.
        </p>
      </LegalSection>

      <LegalSection heading="7. Children's Privacy">
        <p>
          CanteenHub is intended for use by college students and staff and is not directed at
          children under 13.
        </p>
      </LegalSection>

      <LegalSection heading="8. Changes to This Policy">
        <p>
          We may revise this Privacy Policy periodically. Material changes will be notified through
          the Platform.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
