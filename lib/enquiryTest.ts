// Server only. Our own test submits carry the email in ENQUIRY_TEST_EMAIL: the
// enquiry routes answer them as a success and send nothing, write nothing.
// Unset, nothing is ever a test.

export function isEnquiryTest(email: unknown): boolean {
  const marker = process.env.ENQUIRY_TEST_EMAIL?.trim().toLowerCase();
  if (!marker || typeof email !== 'string') return false;
  return email.trim().toLowerCase() === marker;
}
