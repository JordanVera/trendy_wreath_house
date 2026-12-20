import { NextResponse } from "next/server";

type InquiryPayload = {
  projectType?: string;
  season?: string;
  name?: string;
  email?: string;
  phone?: string;
  location?: string;
  message?: string;
  website?: string;
};

const ALLOWED_PROJECT_TYPES = new Set([
  "residential",
  "commercial",
  "seasonal",
  "custom",
  "general",
]);

const PROJECT_LABELS: Record<string, string> = {
  residential: "Residential Installation",
  commercial: "Commercial / Hospitality Installation",
  seasonal: "Year-Round Seasonal Décor",
  custom: "Bespoke Custom Design",
  general: "General Studio Inquiry",
};

function sanitize(value: unknown, maxLength: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function escapeHtml(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export async function POST(request: Request) {
  let body: InquiryPayload;
  try {
    body = (await request.json()) as InquiryPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  // Honeypot field for spam bots
  if (sanitize(body.website, 100).length > 0) {
    return NextResponse.json({ ok: true, delivered: true });
  }

  const rawType = sanitize(body.projectType, 40).toLowerCase();
  const projectType = ALLOWED_PROJECT_TYPES.has(rawType) ? rawType : "residential";
  const season = sanitize(body.season, 80) || "Flexible / Not specified";
  const name = sanitize(body.name, 120);
  const email = sanitize(body.email, 160);
  const phone = sanitize(body.phone, 40);
  const location = sanitize(body.location, 140);
  const message = sanitize(body.message, 4000);

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) fieldErrors.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fieldErrors.email = "Please enter a valid email address.";
  if (message.length < 10) {
    fieldErrors.message = "Please share a few details about your space, timeline, or goals.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json({ error: "Please check the highlighted fields.", fieldErrors }, { status: 400 });
  }

  const projectLabel = PROJECT_LABELS[projectType] ?? "Consultation Request";
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.INQUIRY_TO_EMAIL?.trim() || "info@thetrendywreathhouse.com";
  const fromEmail =
    process.env.INQUIRY_FROM_EMAIL?.trim() || "The Trendy Wreath House <onboarding@resend.dev>";

  if (resendKey) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `New ${projectLabel} Inquiry from ${name}`,
          html: `
            <div style="font-family: Georgia, serif; color: #161411; line-height: 1.6; max-width: 600px;">
              <h2 style="margin-bottom: 4px;">New Consultation Request</h2>
              <p style="color: #8a6f39; text-transform: uppercase; font-size: 12px; letter-spacing: 0.14em; margin-top: 0;">
                ${escapeHtml(projectLabel)} · ${escapeHtml(season)}
              </p>
              <hr style="border: 0; border-top: 1px solid #d8ccb8; margin: 20px 0;" />
              <p><strong>Name:</strong> ${escapeHtml(name)}</p>
              <p><strong>Email:</strong> ${escapeHtml(email)}</p>
              ${phone ? `<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ""}
              ${location ? `<p><strong>Location:</strong> ${escapeHtml(location)}</p>` : ""}
              <p><strong>Project Details:</strong></p>
              <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
            </div>
          `,
        }),
      });

      if (!response.ok) {
        const text = await response.text();
        console.error("inquiry.resend.failed", response.status, text);
        return NextResponse.json(
          { error: "We couldn’t send your inquiry right now. Please call or email the studio directly." },
          { status: 502 },
        );
      }

      return NextResponse.json({ ok: true, delivered: true });
    } catch (error) {
      console.error("inquiry.resend.error", error instanceof Error ? error.message : "unknown");
      return NextResponse.json(
        { error: "We couldn’t send your inquiry right now. Please call or email the studio directly." },
        { status: 502 },
      );
    }
  }

  // Fallback when RESEND_API_KEY is not configured yet
  console.info(
    JSON.stringify({
      type: "studio_inquiry",
      projectType: projectLabel,
      season,
      hasPhone: Boolean(phone),
      location,
      receivedAt: new Date().toISOString(),
    }),
  );

  return NextResponse.json({ ok: true, delivered: false });
}
