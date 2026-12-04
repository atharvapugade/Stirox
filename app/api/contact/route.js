import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  try {
    const body = await request.json();

    // Honeypot anti-spam check: silently accept bot submissions without processing
    if (body.website && String(body.website).trim().length > 0) {
      return NextResponse.json(
        { ok: true, message: "Thank you. Your inquiry has been received." },
        { status: 200 }
      );
    }

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const company = String(body.company || "").trim();
    const service = String(body.service || "").trim();
    const budget = String(body.budget || "").trim();
    const description = String(body.description || "").trim();

    const errors = {};
    if (name.length < 2) errors.name = "Please enter your full name.";
    if (!EMAIL_REGEX.test(email))
      errors.email = "Please enter a valid business email address.";
    if (phone.length < 7)
      errors.phone = "Please enter a valid phone number.";
    if (company.length < 2)
      errors.company = "Please enter your company or organization name.";
    if (!service) errors.service = "Please select a service of interest.";
    if (description.length < 15)
      errors.description =
        "Please provide at least a brief overview of your project (15+ characters).";

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields and try again.",
          errors,
        },
        { status: 400 }
      );
    }

    const payload = {
      name,
      email,
      phone,
      company,
      service,
      budget: budget || "Not specified",
      description,
      submittedAt: new Date().toISOString(),
    };

    // Optional server-side webhook integration (CRM, Slack, email relay)
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!webhookRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "We could not route your inquiry right now. Please try again shortly.",
          },
          { status: 502 }
        );
      }
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you for contacting STIROX Technologies. Your project inquiry has been logged and our team will respond shortly.",
        referenceId: `STX-${Date.now().toString(36).toUpperCase()}`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Invalid request format. Please check your submission and retry.",
      },
      { status: 400 }
    );
  }
}
