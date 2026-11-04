import { Resend } from "resend";
import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(2),
  interest: z.enum(["join", "volunteer", "partner", "general"]),
  message: z.string().min(10).max(1000),
  website: z.string().optional().default(""), // honeypot
});

export async function POST(req: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const contactFrom = process.env.CONTACT_FROM;
    const contactTo = process.env.CONTACT_TO;

    if (!apiKey || !contactFrom || !contactTo) {
      console.error("Contact form email settings are not configured.");
      return NextResponse.json(
        { error: "Contact form is temporarily unavailable" },
        { status: 503 }
      );
    }

    const json = await req.json();
    const parsed = schema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }
    const { name, email, subject, interest, message, website } = parsed.data;

    // honeypot
    if (website && website.trim()) return NextResponse.json({ ok: true });

    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: contactFrom,
      to: contactTo,
      replyTo: email,
      subject: `DSA Contact: ${subject} — from ${name}`,
      text:
        `Name: ${name}\nEmail: ${email}\nInterest: ${interest}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:640px;margin:auto">
          <h2 style="margin:0 0 12px">New Contact Form Submission</h2>
          <p><b>Name:</b> ${escapeHtml(name)}</p>
          <p><b>Email:</b> ${escapeHtml(email)}</p>
          <p><b>Interest:</b> ${escapeHtml(interest)}</p>
          <hr style="border:none;border-top:1px solid #eee;margin:16px 0" />
          <p><b>Subject:</b> ${escapeHtml(subject)}</p>
          <div style="white-space:pre-wrap;line-height:1.6">${escapeHtml(message)}</div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Failed to send" }, { status: 500 });
    }

    console.log("Email sent:", data?.id);
    return NextResponse.json({ ok: true, id: data?.id });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

function escapeHtml(s: string) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
