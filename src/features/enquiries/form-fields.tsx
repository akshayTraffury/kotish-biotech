export const topics = ["General enquiry", "Request a quote", "Product information", "Order follow-up", "Distribution"];
export const replyMethods = ["WhatsApp", "Phone call", "Email"];

export function ContactFields() {
  return (
    <>
      <label>Full name *<input name="name" autoComplete="name" maxLength={80} required placeholder="Your name" /></label>
      <label>Mobile number *<input name="phone" type="tel" autoComplete="tel" maxLength={20} required placeholder="+91" /></label>
      <label>Email address *<input name="email" type="email" autoComplete="email" maxLength={100} required placeholder="you@example.com" /></label>
      <label>City *<input name="city" autoComplete="address-level2" maxLength={70} required placeholder="Your city" /></label>
    </>
  );
}

export function validateContactForm(form: HTMLFormElement) {
  const inputs = form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea");
  for (const input of inputs) {
    let error = "";
    const value = input.value.trim();
    if (input.required && !value) {
      error = "Please complete this field.";
    } else if (input.type === "tel" &&
      (!/^\+?[\d\s().-]+$/.test(value) || !/^[1-9]\d{7,14}$/.test(value.replace(/\D/g, "").replace(/^0/, "")))) {
      error = "Enter a valid phone number with 8 to 15 digits.";
    } else if (input instanceof HTMLInputElement && input.type === "file" && input.files?.length) {
      const file = input.files[0];
      if (!/\.(docx?|pdf)$/i.test(file.name) || file.size > 5 * 1024 * 1024) {
        error = "Select a PDF, DOC or DOCX up to 5 MB.";
      }
    }
    input.setCustomValidity(error);
  }
  return form.reportValidity();
}

export function formText(data: FormData, field: string) {
  const value = data.get(field);
  return typeof value === "string" ? value.trim() : "";
}

export function contactSummary(data: FormData) {
  return `Name: ${formText(data, "name")}\nPhone: ${formText(data, "phone")}\nEmail: ${formText(data, "email")}\nCity: ${formText(data, "city")}`;
}
