import { env } from '../../config/env';

export interface WhatsAppSendResult {
  sent: boolean;
  reason?: string;
  messageId?: string;
}

export async function sendWhatsAppTemplateMessage(
  toPhone: string,
  templateName: string,
  bodyParams: string[],
): Promise<WhatsAppSendResult> {
  if (!env.whatsappToken || !env.whatsappPhoneId) {
    return { sent: false, reason: 'Meta WhatsApp Business Cloud API credentials not configured' };
  }

  const sanitizedPhone = toPhone.replace(/[^\d]/g, '');
  const url = `https://graph.facebook.com/v19.0/${env.whatsappPhoneId}/messages`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.whatsappToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: sanitizedPhone,
        type: 'template',
        template: {
          name: templateName,
          language: { code: 'en' },
          components: [
            {
              type: 'body',
              parameters: bodyParams.map((text) => ({ type: 'text', text })),
            },
          ],
        },
      }),
    });

    const json = (await response.json()) as {
      messages?: { id: string }[];
      error?: { message: string };
    };

    if (!response.ok) {
      return { sent: false, reason: json.error?.message || 'WhatsApp API error' };
    }

    return { sent: true, messageId: json.messages?.[0]?.id };
  } catch (err) {
    return {
      sent: false,
      reason: err instanceof Error ? err.message : 'Network error calling WhatsApp API',
    };
  }
}
