import { PolicyPage } from "@/components/site/policy-page";

export const metadata = { title: "Terms & Conditions", description: "Terms for using the Kotish Biotech product catalogue and enquiry forms." };

export default function TermsPage() {
  return (
    <PolicyPage title="Terms & Conditions">
      <h3>Product information</h3>
      <p>This catalogue is for product identification and enquiries. Check the actual label and your prescription. Ask a qualified healthcare professional for medical advice.</p>
      <h3>Order requests</h3>
      <p>A request does not guarantee supply or reserve stock. Prices, availability, delivery and prescription requirements must be confirmed directly with Kotish Biotech. The website does not collect payment.</p>
      <h3>Use of the site</h3>
      <p>Use the contact and order forms for genuine enquiries. Provide accurate information and only share details you are authorised to use.</p>
    </PolicyPage>
  );
}
