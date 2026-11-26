import { NextResponse } from "next/server";
import { Resend } from "resend";

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const projectType = String(body?.projectType ?? "").trim();
    const details = String(body?.details ?? "").trim();

    if (!name || !email || !details) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and project details." },
        { status: 400 },
      );
    }

    if (!resend) {
      return NextResponse.json(
        { error: "Resend API key not configured" },
        { status: 500 },
      );
    }

    const subject = `Website inquiry${projectType ? ` - ${projectType}` : ""} from ${name}`;

    const html = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1e2530;">
        <h2 style="color: #ff6b00; margin-bottom: 12px;">New Website Inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Project type:</strong> ${escapeHtml(projectType || "Not specified")}</p>
        <p><strong>Details:</strong><br/>${escapeHtml(details).replace(/\n/g, "<br/>")}</p>
      </div>
    `;

    const response = await resend.emails.send({
      from: process.env.RESEND_SENDER ?? "contact@mail.dubemdev.me",
      to: process.env.RESEND_RECIPIENT ?? "dubem1817@gmail.com",
      replyTo: email,
      subject,
      html,
    });

    if (response.error) {
      console.error("Resend API error:", response.error);
      return NextResponse.json(
        { error: response.error.message || "Unable to send email right now." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, id: response.data?.id ?? null });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("send-email route error:", err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
