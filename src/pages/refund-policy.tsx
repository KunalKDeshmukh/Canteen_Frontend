import { RotateCcw } from "lucide-react";
import { LegalLayout, LegalSection } from "@/components/layout/LegalLayout";

export function RefundPolicy() {
  return (
    <LegalLayout title="Refund & Cancellation Policy" updated="21 July 2026" icon={RotateCcw}>
      <LegalSection heading="1. Order Cancellations">
        <p>
          Orders can be cancelled free of charge only before the canteen has started preparing them
          (typically within 2 minutes of placing the order). Once preparation has begun, the order
          cannot be cancelled.
        </p>
      </LegalSection>

      <LegalSection heading="2. Eligibility for Refunds">
        <p>You may be eligible for a full or partial refund if:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>The order was cancelled before preparation began.</li>
          <li>An item was unavailable and could not be substituted.</li>
          <li>The order received was incorrect, incomplete, or of unacceptable quality.</li>
          <li>Payment was deducted but the order failed to register with the canteen.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="3. How to Request a Refund">
        <p>
          Raise a complaint via the Raise Complaint page within 24 hours of the order, including your
          order ID and a description of the issue. You can track the status of your request through
          Track Complaint Status.
        </p>
      </LegalSection>

      <LegalSection heading="4. Refund Processing Time">
        <p>
          Approved refunds are processed to the original payment method within 5–7 business days,
          depending on your bank or payment provider.
        </p>
      </LegalSection>

      <LegalSection heading="5. Non-Refundable Situations">
        <p>
          Refunds will not be issued for orders collected and consumed without a reported issue, or
          for delays caused by the student failing to collect the order within a reasonable time
          after being notified.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
