import { NextResponse } from "next/server";

import { validateAppointment, type AppointmentPayload } from "@/lib/forms";
import { buildWhatsAppLink, sendWhatsAppNotification } from "@/lib/whatsapp";

export async function POST(request: Request) {
  const payload = (await request.json()) as AppointmentPayload;

  if (!validateAppointment(payload)) {
    return NextResponse.json(
      {
        message: "Please complete the required appointment details.",
      },
      { status: 400 },
    );
  }

  const patientMessage = `Appointment request received for ${payload.fullName} (${payload.department}) on ${payload.preferredDate}.`;

  if (payload.consent && payload.whatsapp) {
    await sendWhatsAppNotification({
      templateName:
        process.env.WHATSAPP_APPOINTMENT_TEMPLATE_NAME ?? "appointment_confirmation",
      phone: payload.whatsapp,
      bodyParameters: [payload.fullName, payload.preferredDate, payload.department],
    });
  }

  console.log("Appointment request", payload);

  return NextResponse.json({
    ok: true,
    message:
      "Your request has been received. Our scheduling team will confirm the appointment shortly.",
    whatsappLink: buildWhatsAppLink(patientMessage),
  });
}
