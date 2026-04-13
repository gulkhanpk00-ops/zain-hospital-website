import { hospitalMeta } from "@/lib/site-content";

export function buildWhatsAppLink(message: string) {
  const query = new URLSearchParams({ text: message });
  return `https://wa.me/${hospitalMeta.whatsappNumber}?${query.toString()}`;
}

export async function sendWhatsAppNotification(payload: {
  templateName: string;
  phone: string;
  bodyParameters: string[];
}) {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (!token || !phoneNumberId) {
    console.log("WhatsApp notification skipped", payload);
    return { delivered: false, reason: "missing-config" as const };
  }

  const response = await fetch(
    `https://graph.facebook.com/v21.0/${phoneNumberId}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: payload.phone,
        type: "template",
        template: {
          name: payload.templateName,
          language: { code: "en_US" },
          components: [
            {
              type: "body",
              parameters: payload.bodyParameters.map((text) => ({
                type: "text",
                text,
              })),
            },
          ],
        },
      }),
    },
  );

  if (!response.ok) {
    const error = await response.text();
    console.error("WhatsApp notification failed", error);
    return { delivered: false, reason: "request-failed" as const, error };
  }

  return { delivered: true as const };
}
