export const company = {
  name: "Kotish Biotech",
  phone: "+919870567519",
  phoneLabel: "+91 98705 67519",
  email: "info@kotishbiotech.com",
  address: "B51/5, Somdutt Chamber 1, Bhikaji Cama Palace, New Delhi 110066",
  hours: "Monday–Saturday, 9 am–6 pm IST",
  facebook: "https://www.facebook.com/kotishbiotech",
};

export function whatsappLink(message = "Hello Kotish Biotech, I have a product enquiry.") {
  return "https://wa.me/" + company.phone.slice(1) + "?text=" + encodeURIComponent(message);
}

export function mailLink(subject: string, message: string) {
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}
