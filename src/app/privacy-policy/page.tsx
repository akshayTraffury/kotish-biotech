import { PolicyPage } from "@/components/site/policy-page";

export const metadata = { title: "Privacy Policy", description: "How the Kotish Biotech website handles cart details and enquiries." };

export default function PrivacyPage() {
  return (
    <PolicyPage title="Privacy Policy">
      <h3>What the website stores</h3>
      <p>Your browser saves the product selections and quantities in your cart so you can return to it later. The forms prepare messages in your browser. The website does not save contact information or CVs to its own database.</p>
      <h3>Sending an enquiry</h3>
      <p>When you choose to continue, the message details are passed to WhatsApp or your email app. WhatsApp links can appear in your browser history. You decide whether to send the draft. The selected service handles information under its privacy terms.</p>
      <h3>Contact details</h3>
      <p>Kotish Biotech uses the information you send to respond to your enquiry, order request or job application. Avoid including medical records or other sensitive information.</p>
    </PolicyPage>
  );
}
