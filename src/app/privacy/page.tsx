import React from "react";
import styles from "../legal.module.css";

export const metadata = {
  title: "Privacy Policy | AAYAM INTERIO",
  description: "Privacy Policy for AAYAM INTERIO.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Privacy Policy</h1>
      <div className={styles.lastUpdated}>Last Updated: October 2023</div>

      <div className={styles.content}>
        <p>
          At AAYAM INTERIO, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy outlines how we collect, use, disclose, and safeguard your data when you interact with our website and design services.
        </p>

        <h2>1. Information We Collect</h2>
        <p>We may collect the following types of information:</p>
        <ul>
          <li><strong>Personal Identification Information:</strong> Name, email address, phone number, and physical address provided during consultations or project inquiries.</li>
          <li><strong>Project Specifications:</strong> Floor plans, architectural blueprints, and budgetary information shared for the purpose of interior design execution.</li>
          <li><strong>Technical Data:</strong> IP addresses, browser types, and usage data collected automatically via cookies to improve our website experience.</li>
        </ul>

        <h2>2. How We Use Your Information</h2>
        <p>We utilize the collected information for the following purposes:</p>
        <ul>
          <li>To provide, operate, and maintain our luxury interior design services.</li>
          <li>To communicate with you regarding project updates, billing, and exclusive offerings.</li>
          <li>To coordinate with our network of global artisans, vendors, and contractors on your behalf (only with your explicit consent).</li>
          <li>To improve our website functionality and user experience.</li>
        </ul>

        <h2>3. Data Security and Confidentiality</h2>
        <p>
          We employ industry-standard administrative, technical, and physical security measures to protect your personal information. Due to the high-profile nature of our clientele, we maintain strict non-disclosure protocols regarding project details, location, and client identity unless explicit permission is granted for portfolio usage.
        </p>

        <h2>4. Third-Party Sharing</h2>
        <p>
          We do not sell, trade, or rent your personal identification information to third parties. We may share necessary details with trusted third-party service providers (e.g., freight forwarders, bespoke manufacturers) strictly for the execution of your project, under strict confidentiality agreements.
        </p>

        <h2>5. Your Rights</h2>
        <p>
          You have the right to access, correct, or request the deletion of your personal data at any time. To exercise these rights, please contact our legal team at teams@aayaminterio.com.
        </p>

        <h2>6. Changes to This Policy</h2>
        <p>
          We reserve the right to update this Privacy Policy periodically to reflect changes in our practices or legal obligations. We encourage you to review this page occasionally.
        </p>
      </div>
    </main>
  );
}
