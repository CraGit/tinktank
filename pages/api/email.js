import nodemailer from "nodemailer";

// Create transporter with SMTP configuration from environment variables
const transporter = nodemailer.createTransporter({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

export default async function handler(req, res) {
  // Only allow POST method
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  try {
    await transporter.sendMail({
      to: process.env.SMTP_TO_EMAIL, // Your email where you'll receive emails
      from: process.env.SMTP_FROM_EMAIL, // your SMTP email address
      replyTo: req.body.email,
      subject: `TinkTank - Upit s web stranice`,
      html: `Ime: <strong>${req.body.name}</strong><br/>
      Email: <strong>${req.body.email}</strong><br/>
      Mobitel: <strong>${req.body.phone}</strong><br/>
      Poruka: <strong>${req.body.message}</strong><br/></div>`,
    });
  } catch (error) {
    console.error('Email sending error:', error);
    return res.status(error.statusCode || 500).json({ error: error.message });
  }

  return res.status(200).json({ error: "" });
}
