import { contactSchema, type ContactFieldErrors } from "@/lib/contact-schema";
import { checkRateLimit, getClientKey } from "@/lib/rate-limit";

const NO_STORE = { "Cache-Control": "no-store" };

function json(
  body: Record<string, unknown>,
  status: number,
  headers: Record<string, string> = {},
) {
  return Response.json(body, {
    status,
    headers: { ...NO_STORE, ...headers },
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  const requestKey = getClientKey(request);
  const limit = checkRateLimit(requestKey);

  if (!limit.allowed) {
    return json(
      {
        ok: false,
        code: "RATE_LIMITED",
        message:
          "Too many messages were sent from this connection. Please wait a few minutes and try again.",
      },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return json(
      {
        ok: false,
        code: "INVALID_JSON",
        message: "The request could not be read. Nothing was sent.",
      },
      400,
    );
  }

  if (!raw || typeof raw !== "object") {
    return json(
      {
        ok: false,
        code: "INVALID_REQUEST",
        message: "The request was incomplete. Nothing was sent.",
      },
      400,
    );
  }

  // Honeypot: real visitors never see or fill this field.
  const honeypot = (raw as Record<string, unknown>).company;
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return json(
      {
        ok: false,
        code: "REJECTED",
        message: "The submission was rejected. Nothing was sent.",
      },
      400,
    );
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: ContactFieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (
        typeof key === "string" &&
        key !== "company" &&
        !(key in fieldErrors)
      ) {
        fieldErrors[key as keyof ContactFieldErrors] = issue.message;
      }
    }
    return json(
      {
        ok: false,
        code: "VALIDATION_FAILED",
        message: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      422,
    );
  }

  const data = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  const fallbackEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";

  if (!apiKey || !to || !from) {
    return json(
      {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        message:
          "Email delivery is not configured yet, so nothing was sent. No message left this page.",
        fallbackEmail,
      },
      503,
    );
  }

  const safeSubject = data.subject.replace(/[\r\n]+/g, " ").slice(0, 120);
  const subject = `Portfolio enquiry — ${safeSubject}`;
  const text = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    "",
    data.message,
    "",
    "Consent: yes",
    "Sent from the portfolio contact form.",
  ].join("\n");

  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#101010">
      <p style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#555">Portfolio contact form</p>
      <p><strong>Name:</strong> ${escapeHtml(data.name)}<br/>
      <strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <hr style="border:none;border-top:1px solid #ddd" />
      <p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>
      <hr style="border:none;border-top:1px solid #ddd" />
      <p style="font-size:12px;color:#555">Consent to reply: yes</p>
    </div>
  `.trim();

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.error("Contact email delivery failed with status", response.status);
      return json(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          message:
            "The mail service did not accept the message, so nothing was sent. Please try again later.",
        },
        502,
      );
    }

    return json(
      {
        ok: true,
        message:
          "Your message was accepted by the mail service. Thanks for reaching out — I'll get back to you.",
      },
      200,
    );
  } catch {
    console.error("Contact email delivery request failed");
    return json(
      {
        ok: false,
        code: "DELIVERY_FAILED",
        message:
          "The mail service could not be reached, so nothing was sent. Please try again later.",
      },
      502,
    );
  }
}

export async function GET() {
  return json({ ok: false, code: "METHOD_NOT_ALLOWED" }, 405, {
    Allow: "POST",
  });
}
