"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/icon";
import { getProduct, products } from "@/features/catalogue/catalogue";
import { ContactFields, contactSummary, formText, replyMethods, topics, validateContactForm } from "./form-fields";
import { MessageReview, type Message } from "./message-review";

export function EnquiryForm({ application = false, quote = false, productSlug = "" }: {
  application?: boolean;
  quote?: boolean;
  productSlug?: string;
}) {
  const [message, setMessage] = useState<Message>();
  const title = application ? "application" : "enquiry";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validateContactForm(event.currentTarget)) return;
    const data = new FormData(event.currentTarget);
    const name = formText(data, "name");
    const note = formText(data, "message");
    if (application) {
      const role = formText(data, "role") || "a suitable role";
      const years = formText(data, "years");
      const cv = data.get("cv");
      const experience = years ? `\nYears of experience: ${years}` : "";
      setMessage({
        kind: "application",
        subject: `Career application — ${name}`,
        body: `Hello Kotish Biotech,\n\nI would like to apply for ${role} at Kotish Biotech.\n${contactSummary(data)}${experience}\n\n${note}`.trim(),
        file: cv instanceof File && cv.size > 0 ? cv : undefined,
      });
      return;
    }

    const product = getProduct(formText(data, "product"));
    const topic = formText(data, "topic");
    setMessage({
      kind: "enquiry",
      subject: `${topic} — ${name}`,
      body: `Hello Kotish Biotech,\n\n${topic}${product ? " — " + product.name : ""}\n${note}\n\n${contactSummary(data)}\nPreferred reply: ${formText(data, "reply")}`,
    });
  }

  return (
    <>
      <form className="contactform" onSubmit={submit} onInput={event => {
        const field = event.target;
        if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) field.setCustomValidity("");
      }}>
        <h2>{application ? "Send your CV" : "Send an enquiry"}</h2>
        <div className="formgrid">
          <ContactFields />
          {application ? (
            <>
              <label>Years of experience<input name="years" type="number" min={0} max={80} step={0.5} placeholder="0" /></label>
              <label>Designation<input name="role" maxLength={100} placeholder="Your role" /></label>
              <label className="span">CV or résumé<input name="cv" type="file" accept=".doc,.docx,.pdf" />
                <small>PDF, DOC or DOCX up to 5 MB. You can also attach your CV in your email app.</small>
              </label>
            </>
          ) : (
            <>
              <label>Enquiry type<select name="topic" defaultValue={quote ? topics[1] : topics[0]}>
                {topics.map(topic => <option key={topic}>{topic}</option>)}
              </select></label>
              <label>Preferred reply<select name="reply">
                {replyMethods.map(method => <option key={method}>{method}</option>)}
              </select></label>
              <label className="span">Product (optional)<select name="product" defaultValue={getProduct(productSlug)?.slug ?? ""}>
                <option value="">Choose a product</option>
                {products.map(product => <option key={product.slug} value={product.slug}>{product.name}</option>)}
              </select></label>
            </>
          )}
          <label className="span">{application ? "Message" : "Message *"}
            <textarea name="message" rows={4} maxLength={application ? 2000 : 700} required={!application}
              placeholder={application ? "Tell us about your experience" : "How can we help?"} />
          </label>
        </div>
        <p className="note">{application ? "Review your application before sharing it with Kotish by email." : "Leave out prescriptions and medical history. You’ll review your message before sending it via WhatsApp or email."}</p>
        <button className="btn">Review {title} <Icon name="arrow" /></button>
      </form>
      {message && <MessageReview message={message} onClose={() => setMessage(undefined)} />}
    </>
  );
}
