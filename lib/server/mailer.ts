import nodemailer from "nodemailer";
import { BUSINESS, SERVICES } from "@/lib/constants/business";

function getTransporter() {
  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT || "587", 10);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

function emailWrapper(title: string, body: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Georgia, serif; background: #F5EFE7; color: #3E2A1E; margin: 0; padding: 24px; }
    .container { max-width: 560px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(62,42,30,0.08); }
    .header { background: #6B4226; color: #F5EFE7; padding: 24px; text-align: center; }
    .header h1 { margin: 0; font-size: 20px; letter-spacing: 0.2em; font-weight: normal; }
    .content { padding: 24px; }
    .field { margin-bottom: 16px; }
    .label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #6B4226; margin-bottom: 4px; }
    .value { font-size: 15px; line-height: 1.5; }
    .footer { padding: 16px 24px; background: #F4C6D0; font-size: 12px; text-align: center; color: #3E2A1E; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header"><h1>${BUSINESS.wordmark}</h1></div>
    <div class="content">
      <h2 style="margin-top:0;color:#6B4226;font-weight:normal;">${title}</h2>
      ${body}
    </div>
    <div class="footer">${BUSINESS.name} · ${BUSINESS.address.full}</div>
  </div>
</body>
</html>`;
}

function fieldRow(label: string, value: string): string {
  return `
    <div class="field">
      <div class="label">${label}</div>
      <div class="value">${value.replace(/\n/g, "<br>")}</div>
    </div>`;
}

export async function sendBookingEmail(data: {
  name: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  services: string[];
  notes?: string;
}): Promise<{ success: boolean; error?: string }> {
  const transporter = getTransporter();
  const ownerEmail = process.env.OWNER_EMAIL;

  if (!transporter || !ownerEmail) {
    return { success: false, error: "Email not configured" };
  }

  const serviceNames = data.services
    .map((id) => SERVICES.find((s) => s.id === id)?.name ?? id)
    .join(", ");

  const body = [
    fieldRow("Full Name", data.name),
    fieldRow("Phone", data.phone),
    fieldRow("Preferred Date", data.preferredDate),
    fieldRow("Preferred Time", data.preferredTime),
    fieldRow("Services Requested", serviceNames),
    data.notes ? fieldRow("Additional Notes", data.notes) : "",
  ].join("");

  const html = emailWrapper("New Booking Request", body);

  try {
    await transporter.sendMail({
      from: `"${BUSINESS.name}" <${process.env.SMTP_USER}>`,
      to: ownerEmail,
      replyTo: data.phone.includes("@") ? undefined : undefined,
      subject: `[Booking Request] ${data.name} — ${data.preferredDate}`,
      html,
      text: `Booking Request\n\nName: ${data.name}\nPhone: ${data.phone}\nDate: ${data.preferredDate}\nTime: ${data.preferredTime}\nServices: ${serviceNames}\nNotes: ${data.notes || "—"}`,
    });
    return { success: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[mailer] Booking email failed:", message);
    return { success: false, error: message };
  }
}

export async function sendContactEmail(data: {
  name: string;
  email: string;
  phone?: string;
  message: string;
}): Promise<{ success: boolean; error?: string }> {
  const transporter = getTransporter();
  const ownerEmail = process.env.OWNER_EMAIL;

  if (!transporter || !ownerEmail) {
    return { success: false, error: "Email not configured" };
  }

  const body = [
    fieldRow("Name", data.name),
    fieldRow("Email", data.email),
    data.phone ? fieldRow("Phone", data.phone) : "",
    fieldRow("Message", data.message),
  ].join("");

  const html = emailWrapper("New General Enquiry", body);

  try {
    await transporter.sendMail({
      from: `"${BUSINESS.name}" <${process.env.SMTP_USER}>`,
      to: ownerEmail,
      replyTo: data.email,
      subject: `[Enquiry] ${data.name}`,
      html,
      text: `General Enquiry\n\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "—"}\n\n${data.message}`,
    });
    return { success: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[mailer] Contact email failed:", message);
    return { success: false, error: message };
  }
}
