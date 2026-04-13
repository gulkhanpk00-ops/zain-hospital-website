import { NextResponse } from "next/server";

import { type CallbackPayload, validateCallback } from "@/lib/forms";

export async function POST(request: Request) {
  const payload = (await request.json()) as CallbackPayload;

  if (!validateCallback(payload)) {
    return NextResponse.json(
      {
        message: "Please share your name and phone number.",
      },
      { status: 400 },
    );
  }

  console.log("Callback request", payload);

  return NextResponse.json({
    ok: true,
    message: "Your callback request has been sent successfully.",
  });
}
