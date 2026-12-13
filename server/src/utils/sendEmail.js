const { Resend } = require("resend");

// customer ka text safe banata hai
const escape = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// email ka format check
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const sendInquiryEmail = async (inquiry) => {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY is not configured");
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const { name, email, phone, product, quantity, message } = inquiry;

  const cleanEmail = String(email || "").trim();
  const safeSubjectName = String(name || "")
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, 100);
  const fromAddress =
    process.env.RESEND_FROM_EMAIL || "KBP Website <onboarding@resend.dev>";

  const emailData = {
    from: fromAddress,
    to: [process.env.OWNER_EMAIL],
    subject: `New Inquiry from ${safeSubjectName}`,
    html: `
      <h2>New Inquiry</h2>
      <p><b>Name:</b> ${escape(name)}</p>
      <p><b>Email:</b> ${escape(cleanEmail)}</p>
      <p><b>Phone:</b> ${escape(phone)}</p>
      <p><b>Product:</b> ${escape(product)}</p>
      <p><b>Quantity:</b> ${quantity ? escape(quantity) : "Not specified"}</p>
      <p><b>Message:</b> ${message ? escape(message) : "No additional message"}</p>
    `,
  };

  // replyTo sirf tab jab email sahi ho
  if (isValidEmail(cleanEmail)) {
    emailData.replyTo = cleanEmail;
  }

  const { data, error } = await resend.emails.send(emailData);

  if (error) throw new Error(error.message);
  return data;
};

module.exports = sendInquiryEmail;
