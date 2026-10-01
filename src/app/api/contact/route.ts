import { NextResponse } from "next/server";

const DEFAULT_CRM_API_URL = "https://app.aayaminterio.com/api/integrations/lead-intake";
const DEFAULT_CRM_API_KEY = "aik_e6a25d00a7e6_E89ss_jQDWMrRcMYdpzINSxNxDzp2MyIbE5Xuepj5kE";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, location, category, message } = body;

    // Validate required fields
    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json(
        { error: "Name is required" },
        { status: 400 }
      );
    }

    if (!phone || typeof phone !== "string" || !phone.trim()) {
      return NextResponse.json(
        { error: "Phone number is required" },
        { status: 400 }
      );
    }

    // Prepare CRM payload
    const crmApiUrl = process.env.CRM_API_URL || DEFAULT_CRM_API_URL;
    const crmApiKey = process.env.CRM_API_KEY || DEFAULT_CRM_API_KEY;

    // ISO timestamp with timezone or standard ISO string
    const now = new Date();
    const enquiryDatetime = now.toISOString();

    const tags = ["Website Lead"];
    if (category && category.trim()) {
      tags.push(category.trim());
    }

    const payload: Record<string, unknown> = {
      name: name.trim(),
      phone: phone.trim(),
      source: "website",
      source_lead_id: `web-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      location: location && typeof location === "string" && location.trim() ? location.trim() : undefined,
      category: category && typeof category === "string" && category.trim() ? category.trim() : "General Inquiry",
      enquiry_datetime: enquiryDatetime,
      tags,
    };

    if (email && typeof email === "string" && email.trim()) {
      payload.email = email.trim();
    }

    if (message && typeof message === "string" && message.trim()) {
      payload.notes = message.trim();
      payload.message = message.trim();
    }

    // Dispatch to CRM
    const response = await fetch(crmApiUrl, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${crmApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("CRM Lead Intake API error:", response.status, errorText);
      return NextResponse.json(
        { error: "Failed to submit enquiry to CRM. Please try again later." },
        { status: response.status }
      );
    }

    const result = await response.json().catch(() => ({}));

    return NextResponse.json({
      success: true,
      message: "Enquiry submitted successfully",
      data: result,
    });
  } catch (error) {
    console.error("Error in contact route handler:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while processing your request." },
      { status: 500 }
    );
  }
}
