import { NextRequest, NextResponse } from "next/server";

interface LeadPayload {
  name: string;
  phone: string;
  interest?: string;
  visit?: string;
  source?: string;
  utm?: Record<string, string | undefined>;
  pageUrl?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as LeadPayload;
    const name = (body.name || "").trim();
    const digits = (body.phone || "").replace(/\D/g, "").slice(-10);

    if (!name || name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (!/^[6-9]\d{9}$/.test(digits)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    const record = {
      project: "Arihant Nagar, Sarona, Raipur",
      name,
      phone: `+91${digits}`,
      interest: body.interest || "Self-use home",
      visit: body.visit || "This weekend",
      source: body.source || "landing-form",
      utm: body.utm || {},
      pageUrl: body.pageUrl || "",
      submittedAt: new Date().toISOString(),
    };

    const webhookUrl = process.env.LEAD_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      try {
        const res = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(record),
          signal: controller.signal,
        });
        if (!res.ok) {
          console.error("[/api/lead] Webhook returned non-OK:", res.status);
        }
      } catch (err) {
        console.error("[/api/lead] Webhook error:", err);
      } finally {
        clearTimeout(timeout);
      }
    } else {
      console.info("[/api/lead] Captured lead (LEAD_WEBHOOK_URL not set):", record);
    }

    return NextResponse.json({ ok: true, lead: record });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
