import { NextResponse } from "next/server";

import { type ContactPayload, validateContact } from "@/lib/forms";

export async function POST(request: Request) {
  const payload = (await request.json()) as ContactPayload;

  if (!validateContact(payload)) {
    return NextResponse.json(
      {
        message: "Please complete the required contact details.",
      },
      { status: 400 },
    );
  }

  console.log("Contact request", payload);

  return NextResponse.json({
    ok: true,
    message:
      "Thank you for reaching out. Our patient support team will contact you soon.",
  });
}
