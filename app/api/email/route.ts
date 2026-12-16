import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { escapeHtml } from "@/lib/utils";

type Body = {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
};

export async function POST(request: Request) {
  let body: Body;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = body.name?.trim() || "";
  const email = body.email?.trim() || "";
  const phone = body.phone?.trim() || "";
  const message = body.message?.trim() || "";

  if (!name || !email || !phone || !message) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.SMTP_TO_EMAIL;
  const from = process.env.SMTP_FROM_EMAIL;

  if (!host || !port || !user || !pass || !to || !from) {
    console.error("Missing SMTP environment variables");
    return NextResponse.json({ error: "Server misconfigured" }, { status: 500 });
  }

  const transporter = nodemailer.createTransport({
    host,
    port: parseInt(port, 10),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user, pass },
  });

  try {
    await transporter.sendMail({
      to,
      from,
      replyTo: email,
      subject: "TinkTank - Upit s web stranice",
      html: `Ime: <strong>${escapeHtml(name)}</strong><br/>
Email: <strong>${escapeHtml(email)}</strong><br/>
Mobitel: <strong>${escapeHtml(phone)}</strong><br/>
Poruka: <strong>${escapeHtml(message)}</strong>`,
    });
  } catch (error) {
    console.error("Email sending error:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }

  return NextResponse.json({ error: "" });
}
