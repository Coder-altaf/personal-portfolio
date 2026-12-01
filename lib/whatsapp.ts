import { personal } from "@/data/personal";

interface WhatsAppMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function sendWhatsAppMessage(
  data: WhatsAppMessage
) {
  const phone = personal.whatsapp.trim();

  if (!/^[1-9]\d{7,14}$/.test(phone)) {
    throw new Error(
      "WhatsApp number is not configured correctly."
    );
  }

  const message = `Hello ${personal.name},

I visited your portfolio and would like to connect with you.

*Name:* ${data.name}
*Email:* ${data.email}
*Subject:* ${data.subject}

*Message:*
${data.message}

Sent via Portfolio Website.`;

  const url = `https://wa.me/${phone}?text=${encodeURIComponent(
    message
  )}`;

  window.location.assign(url);
}