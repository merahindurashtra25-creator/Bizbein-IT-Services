import { NextResponse } from "next/server";
import { addDocument } from "../../../lib/db";
import { sendNotificationEmail } from "../../../lib/email";
import { checkRateLimit } from "../../../lib/rateLimit";
import { verifyRecaptcha } from "../../../lib/recaptcha";

const esc = (v) => v.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

// Vercel rejects request bodies above 4.5 MB, so keep resumes well under that.
const MAX_RESUME = 3 * 1024 * 1024;
const SIGNATURES = { pdf: "25504446", doc: "d0cf11e0", docx: "504b0304" };

async function readResume(file) {
  if (!file || typeof file === "string" || !file.size) return {};
  const ext = file.name.split(".").pop().toLowerCase();
  if (file.size > MAX_RESUME) return { error: "Resume must be 3 MB or smaller." };
  const content = Buffer.from(await file.arrayBuffer());
  if (!Object.hasOwn(SIGNATURES, ext) || content.subarray(0, 4).toString("hex") !== SIGNATURES[ext]) {
    return { error: "Upload your resume as a PDF, DOC or DOCX file." };
  }
  return { resume: { filename: file.name.replace(/[^\w. -]/g, "_").slice(-80), content } };
}

export async function POST(request) {
  const limit = checkRateLimit(request, { limit: 5, windowMs: 60_000 });
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  try {
    const isUpload = request.headers.get("content-type")?.startsWith("multipart/form-data");
    const body = isUpload ? Object.fromEntries(await request.formData()) : await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const type = String(body.type || "Business enquiry").trim();
    const message = String(body.message || "").trim();

    if (!name || (!email && !phone) || !message) {
      return NextResponse.json(
        { error: "Name, message, and an email or phone number are required." },
        { status: 400 }
      );
    }

    const captcha = await verifyRecaptcha(body.recaptchaToken);
    if (!captcha.ok) {
      return NextResponse.json({ error: captcha.error }, { status: 400 });
    }

    const { resume, error } = await readResume(body.resume);
    if (error) return NextResponse.json({ error }, { status: 400 });

    const saved = await addDocument("enquiries", {
      name, email, phone, type,
      message: resume ? `${message}\n\nResume (sent by email): ${resume.filename}` : message,
    });

    const mail = await sendNotificationEmail({
      attachments: resume ? [resume] : undefined,
      subject: `[BizBein Enquiry] ${type} from ${name}`,
      replyTo: email || undefined,
      html: `<h2>New Website Enquiry</h2>
        <p><strong>Name:</strong> ${esc(name)}</p>
        <p><strong>Email:</strong> ${esc(email) || "Not provided"}</p>
        <p><strong>Phone:</strong> ${esc(phone) || "Not provided"}</p>
        <p><strong>Type:</strong> ${esc(type)}</p>
        <p><strong>Message:</strong><br/>${esc(message).replace(/\n/g, "<br/>")}</p>`,
    }).catch(() => ({ sent: false }));

    // The file is only delivered by email, so never report success if that failed.
    if (resume && !mail.sent) {
      return NextResponse.json(
        { error: "We could not send your resume. Please email it to info@bizbein.com." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, id: saved.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
