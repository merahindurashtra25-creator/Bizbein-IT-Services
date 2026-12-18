import { NextResponse } from "next/server";
import { addDocument } from "../../../lib/db";
import { sendNotificationEmail } from "../../../lib/email";
import { checkRateLimit } from "../../../lib/rateLimit";
import { verifyRecaptcha } from "../../../lib/recaptcha";

export async function POST(request) {
  const limit = checkRateLimit(request, { limit: 5, windowMs: 60_000 });
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const type = String(body.type || "Business enquiry").trim();
    const message = String(body.message || "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const captcha = await verifyRecaptcha(body.recaptchaToken);
    if (!captcha.ok) {
      return NextResponse.json({ error: captcha.error }, { status: 400 });
    }

    const saved = await addDocument("enquiries", { name, email, phone, type, message });

    await sendNotificationEmail({
      subject: `[BizBein Enquiry] ${type} from ${name}`,
      replyTo: email,
      html: `<h2>New Website Enquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
        <p><strong>Type:</strong> ${type}</p>
        <p><strong>Message:</strong><br/>${message.replace(/\n/g, "<br/>")}</p>`,
    }).catch(() => {});

    return NextResponse.json({ ok: true, id: saved.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
