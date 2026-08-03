import { Truck } from "lucide-react";
import { LegalLayout, LegalSection } from "@/components/layout/LegalLayout";

export function ShippingPolicy() {
  return (
    <LegalLayout title="Shipping / Delivery Policy" updated="21 July 2026" icon={Truck}>
      <LegalSection heading="1. Delivery Model">
        <p>
          CanteenHub operates on a campus pickup-token model. Once an order is placed, it is prepared
          by the selected canteen and a token number is generated for collection at the counter — no
          physical shipping is involved.
        </p>
      </LegalSection>

      <LegalSection heading="2. Preparation & Wait Times">
        <p>
          Estimated preparation times are shown at checkout and may vary based on order volume and
          item complexity. You will receive live status updates — Placed, Preparing, Ready for
          Pickup, and Collected — on the Track Order page.
        </p>
      </LegalSection>

      <LegalSection heading="3. Collection">
        <p>
          Please collect your order using your token number within a reasonable time after it is
          marked "Ready for Pickup" to ensure food quality and temperature.
        </p>
      </LegalSection>

      <LegalSection heading="4. Delays">
        <p>
          While we work with canteens to keep wait times accurate, delays may occasionally occur due
          to high demand. We appreciate your patience and encourage you to report significant delays
          through the Help Center.
        </p>
      </LegalSection>

      <LegalSection heading="5. Serviceable Locations">
        <p>
          CanteenHub currently supports pickup ordering only at partnered campus canteens listed
          within the Platform.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
