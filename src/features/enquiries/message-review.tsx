"use client";

import { useRef, useState } from "react";
import { Dialog, CloseButton } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { company, mailLink, whatsappLink } from "@/lib/company";

export interface Message {
  kind: "application" | "enquiry" | "order request";
  subject: string;
  body: string;
  file?: File;
}

export function MessageReview({ message, onClose }: { message: Message; onClose: () => void }) {
  const [status, setStatus] = useState("");
  const preview = useRef<HTMLPreElement>(null);
  const { kind, subject, body, file } = message;
  const application = kind === "application";
  const canShare = file && navigator.canShare?.({ files: [file] });

  async function copy() {
    try {
      await navigator.clipboard.writeText(body);
      setStatus("Message copied.");
    } catch {
      const selection = window.getSelection();
      if (preview.current && selection) {
        const range = document.createRange();
        range.selectNodeContents(preview.current);
        selection.removeAllRanges();
        selection.addRange(range);
        setStatus("Message selected. Use Copy on your device.");
      }
    }
  }

  async function share() {
    if (!file) return;
    try {
      await navigator.share({ title: subject, text: body + "\nRecipient: " + company.email, files: [file] });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setStatus("Open your email app and attach your CV manually.");
      }
    }
  }

  return (
    <Dialog className="overlay small" label={`Review your ${kind}`} open onClose={onClose}>
      <div className="panel review">
        <div className="paneltop">
          <h2>Review your {kind}</h2>
          <CloseButton />
        </div>
        <pre ref={preview}>{body}</pre>
        {application ? (
          <p>Send your CV to {company.email}. {file ? <>Attach <strong>{file.name}</strong> in your email app before sending.</> : "Attach your CV in your email app before sending."}</p>
        ) : (
          <p>Send this draft from WhatsApp or email.
            {kind === "order request" && " Kotish will confirm price, availability and any prescription requirements."}</p>
        )}
        <div className="actions">
          {!application && <a className="btn" href={whatsappLink(body)} target="_blank" rel="noopener noreferrer"><Icon name="wa" /> Continue to WhatsApp</a>}
          <a className={application ? "btn" : "outline"} href={mailLink(subject, body)}><Icon name="mail" /> Open email</a>
          {canShare && <button className="outline" type="button" onClick={share}>Share with CV</button>}
        </div>
        <button className="copymsg" type="button" onClick={copy}><Icon name="copy" /> Copy message</button>
        <br />
        <button className="edit" type="button" onClick={event => event.currentTarget.closest("dialog")?.close()}>Edit details</button>
        <p className="note" role="status">{status}</p>
      </div>
    </Dialog>
  );
}
