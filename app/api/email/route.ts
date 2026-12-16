import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { escapeHtml } from "@/lib/utils";

type InquiryType = "cowork" | "rental" | "other";
type CoworkPlan = "daily" | "weekly" | "monthly" | "yearly";
type RentalMode = "oneTime" | "standing";

type Body = {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  inquiryType?: InquiryType;
  coworkPlan?: CoworkPlan;
  rentalMode?: RentalMode;
  preferredDate?: string;
  preferredDateTime?: string;
  durationHours?: string;
  locale?: string;
};

const inquiryLabels: Record<InquiryType, string> = {
  cowork: "Coworking",
  rental: "Iznajmljivanje prostora",
  other: "Ostalo",
};

const planLabels: Record<CoworkPlan, string> = {
  daily: "Dnevno / Daily",
  weekly: "Tjedno / Weekly",
  monthly: "Mjesečno / Monthly",
  yearly: "Godišnje / Yearly",
};

const rentalModeLabels: Record<RentalMode, string> = {
  oneTime: "Jednokratno / One-time",
  standing: "Stalni termin / Standing",
};

function row(label: string, value: string) {
  return `${escapeHtml(label)}: <strong>${escapeHtml(value)}</strong><br/>`;
}

function formatDateTime(value: string) {
  const normalized = value.includes("T") ? value : value.replace(" ", "T");
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("hr-HR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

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
  const inquiryType = body.inquiryType;
  const coworkPlan = body.coworkPlan;
  const rentalMode = body.rentalMode;
  const preferredDate = body.preferredDate?.trim() || "";
  const preferredDateTime = body.preferredDateTime?.trim() || "";
  const durationHours = body.durationHours?.trim() || "";
  const locale = body.locale?.trim() || "";

  if (!name || !email || !phone || !message || !inquiryType) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  if (!["cowork", "rental", "other"].includes(inquiryType)) {
    return NextResponse.json({ error: "Invalid inquiry type" }, { status: 400 });
  }

  if (inquiryType === "cowork" && (!coworkPlan || !(coworkPlan in planLabels))) {
    return NextResponse.json({ error: "Missing cowork plan" }, { status: 400 });
  }

  if (
    inquiryType === "rental" &&
    (!rentalMode || !(rentalMode in rentalModeLabels))
  ) {
    return NextResponse.json({ error: "Missing rental mode" }, { status: 400 });
  }

  if (!/^\+[1-9]\d{6,14}$/.test(phone)) {
    return NextResponse.json({ error: "Invalid phone" }, { status: 400 });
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

  const typeLabel = inquiryLabels[inquiryType];
  let detailsHtml = row("Vrsta upita", typeLabel);

  if (inquiryType === "cowork" && coworkPlan) {
    detailsHtml += row("Paket", planLabels[coworkPlan]);
  }

  if (inquiryType === "rental" && rentalMode) {
    detailsHtml += row("Rezervacija", rentalModeLabels[rentalMode]);
  }

  if (preferredDate) {
    detailsHtml += row("Željeni datum", preferredDate);
  }

  if (preferredDateTime) {
    detailsHtml += row("Željeni datum i vrijeme", formatDateTime(preferredDateTime));
  }

  if (durationHours) {
    detailsHtml += row("Trajanje (sati)", durationHours);
  }

  if (locale) {
    detailsHtml += row("Jezik stranice", locale);
  }

  try {
    await transporter.sendMail({
      to,
      from,
      replyTo: email,
      subject: `TinkTank - ${typeLabel} - ${name}`,
      html: `${detailsHtml}
Ime: <strong>${escapeHtml(name)}</strong><br/>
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
