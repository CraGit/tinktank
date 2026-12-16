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

type Detail = { label: string; value: string };

const inquiryLabels: Record<InquiryType, string> = {
  cowork: "Coworking",
  rental: "Iznajmljivanje prostora",
  other: "Ostalo",
};

const planLabels: Record<CoworkPlan, string> = {
  daily: "Dnevno",
  weekly: "Tjedno",
  monthly: "Mjesečno",
  yearly: "Godišnje",
};

const rentalModeLabels: Record<RentalMode, string> = {
  oneTime: "Jednokratno",
  standing: "Stalni termin",
};

const localeLabels: Record<string, string> = {
  hr: "Hrvatski",
  en: "English",
};

const croatianMonths = [
  "siječnja",
  "veljače",
  "ožujka",
  "travnja",
  "svibnja",
  "lipnja",
  "srpnja",
  "kolovoza",
  "rujna",
  "listopada",
  "studenoga",
  "prosinca",
] as const;

function parseLocalDateParts(value: string) {
  const match = value
    .trim()
    .match(
      /^(\d{4})-(\d{2})-(\d{2})(?:[T\s](\d{2}):(\d{2})(?::(\d{2}))?)?/
    );

  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const hour = match[4] !== undefined ? Number(match[4]) : null;
  const minute = match[5] !== undefined ? Number(match[5]) : null;

  if (
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > 31 ||
    (hour !== null && (hour < 0 || hour > 23)) ||
    (minute !== null && (minute < 0 || minute > 59))
  ) {
    return null;
  }

  return { year, month, day, hour, minute };
}

function formatCroatianDate(value: string) {
  const parts = parseLocalDateParts(value);
  if (!parts) return value;

  const datePart = `${parts.day}. ${croatianMonths[parts.month - 1]} ${parts.year}.`;

  if (parts.hour === null || parts.minute === null) {
    return datePart;
  }

  const time = `${String(parts.hour).padStart(2, "0")}:${String(parts.minute).padStart(2, "0")}`;
  return `${datePart} u ${time}`;
}

function detailRow(label: string, value: string) {
  return `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #ebe7e2;color:#5c5c5c;font-size:13px;width:38%;vertical-align:top;">
        ${escapeHtml(label)}
      </td>
      <td style="padding:10px 0;border-bottom:1px solid #ebe7e2;color:#1a1a1a;font-size:15px;font-weight:700;vertical-align:top;">
        ${escapeHtml(value)}
      </td>
    </tr>`;
}

function buildEmailHtml({
  typeLabel,
  details,
  name,
  email,
  phone,
  message,
}: {
  typeLabel: string;
  details: Detail[];
  name: string;
  email: string;
  phone: string;
  message: string;
}) {
  const detailRows = details.map((item) => detailRow(item.label, item.value)).join("");
  const messageHtml = escapeHtml(message).replace(/\r\n|\n|\r/g, "<br/>");

  return `<!DOCTYPE html>
<html lang="hr">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>TinkTank upit</title>
</head>
<body style="margin:0;padding:0;background:#f7f5f3;font-family:Nunito,Arial,Helvetica,sans-serif;color:#1a1a1a;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f7f5f3;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #ebe7e2;">
          <tr>
            <td style="background:#b70000;padding:22px 28px;">
              <div style="font-size:12px;letter-spacing:0.14em;text-transform:uppercase;color:rgba(255,255,255,0.82);font-weight:700;">
                TinkTank
              </div>
              <div style="margin-top:6px;font-size:22px;line-height:1.3;font-weight:800;color:#ffffff;">
                Novi upit s weba
              </div>
              <div style="margin-top:8px;display:inline-block;background:rgba(255,255,255,0.16);color:#ffffff;font-size:13px;font-weight:700;padding:6px 10px;border-radius:999px;">
                ${escapeHtml(typeLabel)}
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:28px;">
              <div style="font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#b70000;font-weight:800;margin-bottom:8px;">
                Detalji upita
              </div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                ${detailRows}
              </table>

              <div style="margin-top:28px;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#b70000;font-weight:800;margin-bottom:8px;">
                Kontakt
              </div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                ${detailRow("Ime", name)}
                ${detailRow("E-mail", email)}
                ${detailRow("Mobitel", phone)}
              </table>

              <div style="margin-top:28px;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#b70000;font-weight:800;margin-bottom:10px;">
                Poruka
              </div>
              <div style="background:#f7f5f3;border:1px solid #ebe7e2;border-radius:12px;padding:16px 18px;font-size:15px;line-height:1.6;color:#1a1a1a;white-space:normal;">
                ${messageHtml}
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 28px 22px;border-top:1px solid #ebe7e2;background:#faf9f7;color:#5c5c5c;font-size:12px;">
              Odgovori na ovaj e-mail ide izravno pošiljatelju (${escapeHtml(email)}).
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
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
  const details: Detail[] = [{ label: "Vrsta upita", value: typeLabel }];

  if (inquiryType === "cowork" && coworkPlan) {
    details.push({ label: "Paket", value: planLabels[coworkPlan] });
  }

  if (inquiryType === "rental" && rentalMode) {
    details.push({ label: "Rezervacija", value: rentalModeLabels[rentalMode] });
  }

  if (preferredDate) {
    details.push({
      label: "Željeni datum",
      value: formatCroatianDate(preferredDate),
    });
  }

  if (preferredDateTime) {
    details.push({
      label: "Željeni datum i vrijeme",
      value: formatCroatianDate(preferredDateTime),
    });
  }

  if (durationHours) {
    details.push({
      label: "Trajanje",
      value: `${durationHours} ${durationHours === "1" ? "sat" : "sati"}`,
    });
  }

  if (locale) {
    details.push({
      label: "Jezik stranice",
      value: localeLabels[locale] || locale,
    });
  }

  try {
    await transporter.sendMail({
      to,
      from,
      replyTo: email,
      subject: `TinkTank · ${typeLabel} · ${name}`,
      html: buildEmailHtml({
        typeLabel,
        details,
        name,
        email,
        phone,
        message,
      }),
    });
  } catch (error) {
    console.error("Email sending error:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }

  return NextResponse.json({ error: "" });
}
