import Faq from "../../components/Faq";
import Gif from "../../components/Gif";
import { company } from "../../lib/data";

export const metadata = { title: "Terms of Service" };

const faqs = [
  ["Do you guarantee rankings or sales?", "No. Results depend on many factors, so we do not guarantee rankings, follower counts or sales figures."],
  ["Which law applies to these terms?", "The laws of India, with jurisdiction in SAS Nagar (Mohali), Punjab."],
  ["Who do I contact about the terms?", "Email info@bizbein.com."],
  ["What defines the scope of my project?", "A Statement of Work signed by both sides, covering scope, timelines and payment milestones."],
  ["When are payments due?", "According to the payment milestones in your Statement of Work."],
  ["How are monthly services billed?", "As agreed in your Statement of Work."],
  ["Which services do these terms cover?", "Website development, Instagram handling, SEO and digital marketing."],
  ["What if I want to change the scope?", "Contact us, and agree any change in writing before work on it starts."],
];

export default function TermsPage() {
  return (
    <main className="wrap sec" style={{ maxWidth: 820 }}>
      <Gif name="policy" size={72} />
      <h1 className="h1">Terms of Service</h1>
      <p className="lead">Last updated: December 2026 · {company.name}</p>
      <div className="card">
        <h3>1. Services &amp; Deliverables</h3>
        <p>
          All website development, Instagram handling, SEO and digital marketing
          engagements are governed by a mutually signed Statement of Work (SOW) specifying scope,
          timelines, and payment milestones.
        </p>
        <h3>2. Ongoing Services</h3>
        <p>
          Monthly services such as Instagram handling, SEO and digital marketing
          are billed as agreed in the SOW. Results depend on many factors, so we
          do not guarantee specific rankings, follower counts or sales figures.
        </p>
        <h3>3. Governing Law</h3>
        <p>
          These terms are governed by the laws of India with jurisdiction in SAS
          Nagar (Mohali), Punjab. Questions? Reach out at {company.email}.
        </p>
      </div>
      <Faq items={faqs} />

    </main>
  );
}
