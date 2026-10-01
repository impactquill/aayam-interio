import React from "react";
import styles from "../legal.module.css";

export const metadata = {
  title: "Terms of Service | AAYAM INTERIO",
  description: "Terms of Service for AAYAM INTERIO.",
};

export default function TermsOfServicePage() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Terms of Service</h1>
      <div className={styles.lastUpdated}>Last Updated: October 2023</div>

      <div className={styles.content}>
        <p>
          Welcome to AAYAM INTERIO. By accessing our website or engaging our services, you agree to be bound by the following Terms of Service. Please read them carefully.
        </p>

        <h2>1. Services Rendered</h2>
        <p>
          AAYAM INTERIO provides premium architectural, interior design, and turnkey execution services. The specific scope, timeline, and deliverables for any project will be detailed in a separate, formal contract agreed upon by both parties prior to the commencement of work.
        </p>

        <h2>2. Intellectual Property</h2>
        <p>
          All content on this website, including but not limited to photographs, 3D renders, text, graphics, logos, and architectural concepts, is the exclusive property of AAYAM INTERIO and is protected by international copyright laws. You may not reproduce, distribute, or utilize our intellectual property without prior written consent.
        </p>

        <h2>3. Client Responsibilities</h2>
        <p>
          To ensure the seamless execution of our design projects, clients are expected to provide timely approvals, accurate site information, and adhere to the payment schedules outlined in their specific project contracts. Delays in client feedback may impact project timelines.
        </p>

        <h2>4. Pricing and Payments</h2>
        <p>
          Project estimates are valid for 30 days from issuance due to fluctuating global material costs. All bespoke furniture, imported textiles, and custom millwork require a non-refundable deposit prior to procurement. Final payments are due upon project handover.
        </p>

        <h2>5. Warranties and Limitations of Liability</h2>
        <p>
          AAYAM INTERIO partners with elite global artisans and manufacturers. While we facilitate warranties provided by these third-party vendors for materials and appliances, AAYAM INTERIO&apos;s liability for indirect, incidental, or consequential damages arising from the execution of the project is strictly limited to the professional fees paid for our design services.
        </p>

        <h2>6. Dispute Resolution</h2>
        <p>
          Any disputes arising from these Terms of Service or our design contracts shall be resolved through binding arbitration in Greater Noida, India, in accordance with applicable laws.
        </p>

        <h2>7. Contact Information</h2>
        <p>
          For any questions regarding these Terms of Service, please contact us at teams@aayaminterio.com or visit our headquarters in Greater Noida.
        </p>
      </div>
    </main>
  );
}
