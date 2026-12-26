import Faq from "../../components/Faq";
import Gif from "../../components/Gif";
import { company } from "../../lib/data";

export const metadata = { title: "Privacy Policy" };

const faqs = [
  ["Do you sell my information?", "No. We never sell or rent your personal information."],
  ["Where are submitted records stored?", "In Google Cloud Firestore, protected by role-based access controls, with reCAPTCHA to prevent spam."],
  ["How do I update or delete my data?", "Email your request to info@bizbein.com."],
];

export default function PrivacyPolicyPage() {
  return (
    <main className="wrap sec" style={{ maxWidth: 820 }}>
      <Gif name="policy" size={72} />
      <h1 className="h1">Privacy Policy</h1>
      <p className="lead">Last updated: December 2026 · {company.name}</p>
      <div className="card">
        <h3>1. Information We Collect</h3>
        <p>
          When you submit a contact enquiry, we collect your name, email, phone number, and
          submitted details solely to respond to your request.
        </p>
        <h3>2. How We Use &amp; Protect Data</h3>
        <p>
          Submitted records are stored securely in Google Cloud Firestore and protected by role-based access controls and reCAPTCHA spam
          prevention. We never sell or rent your personal information.
        </p>
        <h3>3. Contact &amp; Deletion Requests</h3>
        <p>
          To request updates or deletion of your data, email us at {company.email}.
        </p>
      </div>
      <Faq items={faqs} />

    </main>
  );
}
