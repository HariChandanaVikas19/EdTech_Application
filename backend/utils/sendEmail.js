const sendEmail = async (to, subject, text, html) => {
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": process.env.BREVO_API_KEY,
      "Content-Type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify({
      sender: { name: "EduTech", email: process.env.EMAIL_FROM },
      to: [{ email: to }],
      subject,
      ...(html ? { htmlContent: html } : { textContent: text }),
    }),
    signal: AbortSignal.timeout(10000), // fail after 10s instead of hanging
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Email failed: ${res.status} ${body}`);
  }
};

module.exports = sendEmail;