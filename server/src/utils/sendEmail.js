const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

// customer ka text safe banata hai
const escape = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

// email ka format check
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const sendInquiryEmail = async (inquiry) => {
  const { name, email, phone, product, quantity, message } = inquiry;

  const cleanEmail = String(email || "").trim();

  const emailData = {
    from: "KBP Website <onboarding@resend.dev>",
    to: [process.env.OWNER_EMAIL],
    subject: `New Inquiry from ${name}`,
    html: `
      <h2>New Inquiry</h2>
      <p><b>Name:</b> ${escape(name)}</p>
      <p><b>Email:</b> ${escape(cleanEmail)}</p>
      <p><b>Phone:</b> ${escape(phone)}</p>
      <p><b>Product:</b> ${escape(product)}</p>
      <p><b>Quantity:</b> ${escape(quantity)}</p>
      <p><b>Message:</b> ${escape(message)}</p>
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
