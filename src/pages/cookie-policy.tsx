import { Cookie } from "lucide-react";
import { LegalLayout, LegalSection } from "@/components/layout/LegalLayout";

export function CookiePolicy() {
  return (
    <LegalLayout title="Cookie Policy" updated="21 July 2026" icon={Cookie}>
      <LegalSection heading="1. What Are Cookies">
        <p>
          Cookies are small text files stored on your device that help websites remember information
          about your visit, such as your login state and cart contents.
        </p>
      </LegalSection>

      <LegalSection heading="2. How CanteenHub Uses Cookies">
        <ul className="list-disc pl-5 space-y-1">
          <li><span className="text-foreground font-medium">Essential cookies</span> — keep you signed in and maintain your cart across pages.</li>
          <li><span className="text-foreground font-medium">Preference cookies</span> — remember your selected canteen and display preferences.</li>
          <li><span className="text-foreground font-medium">Analytics cookies</span> — help us understand how the Platform is used so we can improve it.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="3. Managing Cookies">
        <p>
          Most browsers allow you to control cookies through their settings. Disabling essential
          cookies may affect your ability to stay logged in or use the cart and checkout features.
        </p>
      </LegalSection>

      <LegalSection heading="4. Third-Party Cookies">
        <p>
          We do not use third-party advertising cookies. Any analytics tools used operate under
          strict data-minimization practices.
        </p>
      </LegalSection>

      <LegalSection heading="5. Changes to This Policy">
        <p>
          We may update this Cookie Policy from time to time to reflect changes in technology or
          regulation.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
