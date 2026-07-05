import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation/schemas";
import { sendContactEmail } from "@/lib/server/mailer";
import { logEnquiry } from "@/lib/server/storage";
import { checkRateLimit, getClientIp } from "@/lib/server/rateLimit";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rateCheck = checkRateLimit(ip);

    if (!rateCheck.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429, headers: { "Retry-After": String(rateCheck.retryAfter) } }
      );
    }

    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      const firstError = Object.values(fieldErrors).flat()[0] || "Invalid submission";
      return NextResponse.json({ error: firstError, fieldErrors }, { status: 400 });
    }

    const { website, phone, ...data } = parsed.data;

    if (website && website.length > 0) {
      return NextResponse.json({ success: true });
    }

    const emailResult = await sendContactEmail({
      ...data,
      phone: phone || undefined,
    });

    if (!emailResult.success) {
      console.error("[contact] Email failed but logging enquiry:", emailResult.error);
    }

    await logEnquiry(
      "contact",
      { ...data, phone: phone || undefined },
      ip
    );

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[contact] Unexpected error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
