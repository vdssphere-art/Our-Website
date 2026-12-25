export const CONTACT_EMAIL = "vishnugpt21@gmail.com";

export interface InquiryDetails {
  name: string;
  email: string;
  details: string;
}

/** Builds a pre-filled mailto draft so inquiries work on a static export without a backend. */
export function buildInquiryMailto({ name, email, details }: InquiryDetails): string {
  const subject = `Project Inquiry from ${name.trim()} | VDS_SPHERE`;
  const body = [
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    "",
    "Project Details:",
    details.trim(),
  ].join("\n");

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
