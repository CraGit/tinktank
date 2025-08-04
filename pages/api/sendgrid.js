import nodemailer from "nodemailer";

// Create transporter with your SMTP configuration
const transporter = nodemailer.createTransporter({
  host: "mail.killerclick.com",
  port: 465,
  secure: true, // true for 465, false for other ports
  auth: {
    user: "smtp@killerclick.com",
    pass: "11KCsmtp11!!"
  }
});

async function sendEmail(req, res) {
  try {
    await transporter.sendMail({
      to: "info@tinktank.hr", // Your email where you'll receive emails
      from: "smtp@killerclick.com", // your SMTP email address
      replyTo: req.body.email,
      subject: `TinkTank - Upit s web stranice`,
      html: `Ime: <strong>${req.body.name}</strong><br/>
      Email: <strong>${req.body.email}</strong><br/>
      Mobitel: <strong>${req.body.phone}</strong><br/>
      Poruka: <strong>${req.body.message}</strong><br/></div>`,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({ error: error.message });
  }

  return res.status(200).json({ error: "" });
}

export default sendEmail;
