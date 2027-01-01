import { Resend } from "resend";

export async function sendNotificationEmail({ subject, html, replyTo, attachments }) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFICATION_TO_EMAIL || "info@bizbein.com";
  const from = process.env.NOTIFICATION_FROM_EMAIL || "BizBein <onboarding@resend.dev>";

  if (!apiKey) {
    return { sent: false, reason: "RESEND_API_KEY not configured" };
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    subject,
    html,
    ...(replyTo ? { replyTo } : {}),
    ...(attachments ? { attachments } : {}),
  });

  if (error) {
    throw new Error(error.message || "Failed to send notification email");
  }
  return { sent: true };
}
