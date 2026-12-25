import { Resend } from 'resend';
import { env } from '../../config/env';
import type { IEnquiry } from '../../models/Enquiry';

const resend = env.resendApiKey ? new Resend(env.resendApiKey) : null;

function wrapEmailHtml(title: string, bodyHtml: string): string {
  return `
  <!DOCTYPE html>
  <html>
    <body style="margin:0;padding:0;background-color:#F1EBDD;font-family:Arial,sans-serif;color:#252725;">
      <div style="max-width:600px;margin:24px auto;background:#FFFFFF;border:1px solid #E5DEC9;padding:32px;">
        <p style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#A65F40;margin:0 0 8px;">
          ${env.businessName}
        </p>
        <h1 style="font-size:22px;margin:0 0 20px;color:#252725;">${title}</h1>
        ${bodyHtml}
        <hr style="border:none;border-top:1px solid #E5DEC9;margin:28px 0;" />
        <p style="font-size:12px;color:#666;margin:0;">
          ${env.businessName} &bull; ${env.businessPhone}
        </p>
      </div>
    </body>
  </html>`;
}

export async function sendCustomerAcknowledgement(enquiry: IEnquiry) {
  if (!resend) return { sent: false, reason: 'RESEND_API_KEY not configured' };

  const html = wrapEmailHtml(
    "We've received your painting enquiry.",
    `
    <p>Dear ${enquiry.fullName},</p>
    <p>Thank you for reaching out to ${env.businessName}. We have received your quotation request and our team is reviewing your project details.</p>
    <table style="width:100%;border-collapse:collapse;margin:16px 0;font-size:14px;">
      <tr><td style="padding:6px 0;color:#666;">Reference:</td><td style="padding:6px 0;font-weight:bold;">${enquiry.reference}</td></tr>
      <tr><td style="padding:6px 0;color:#666;">Service:</td><td style="padding:6px 0;">${enquiry.paintingType} (${enquiry.propertyType})</td></tr>
      <tr><td style="padding:6px 0;color:#666;">Location:</td><td style="padding:6px 0;">${enquiry.locality}, ${enquiry.city}</td></tr>
      <tr><td style="padding:6px 0;color:#666;">Timeline:</td><td style="padding:6px 0;">${enquiry.schedule}</td></tr>
    </table>
    <p><strong>Next Steps:</strong> We will contact you via ${enquiry.preferredContact} to coordinate a site inspection or consultation.</p>
    `,
  );

  const result = await resend.emails.send({
    from: env.emailFrom,
    to: enquiry.email,
    subject: "We've received your painting enquiry.",
    html,
  });

  return { sent: true, id: result.data?.id };
}

export async function sendOwnerNotification(enquiry: IEnquiry) {
  if (!resend || !env.ownerEmail) {
    return { sent: false, reason: 'RESEND_API_KEY or OWNER_EMAIL not configured' };
  }

  const html = wrapEmailHtml(
    'New Painting Project Enquiry',
    `
    <p><strong>Reference:</strong> ${enquiry.reference}</p>
    <p><strong>Customer:</strong> ${enquiry.fullName} (${enquiry.phone} | ${enquiry.email})</p>
    <p><strong>Property &amp; Service:</strong> ${enquiry.propertyType} — ${enquiry.paintingType}</p>
    <p><strong>Size:</strong> ${enquiry.approximateArea || 'N/A'} | Rooms: ${enquiry.rooms || 'N/A'} | Floors: ${enquiry.floors || 'N/A'}</p>
    <p><strong>Location:</strong> ${enquiry.locality}, ${enquiry.city} ${enquiry.pinCode || ''}</p>
    <p><strong>Timeline:</strong> ${enquiry.schedule}</p>
    <p><strong>Images Uploaded:</strong> ${enquiry.images.length}</p>
    <p><strong>Message:</strong> ${enquiry.message || 'None'}</p>
    `,
  );

  const result = await resend.emails.send({
    from: env.emailFrom,
    to: env.ownerEmail,
    subject: `New Painting Project Enquiry — ${enquiry.reference}`,
    html,
  });

  return { sent: true, id: result.data?.id };
}

export async function sendFollowUpEmail(enquiry: IEnquiry, customNote?: string) {
  if (!resend) return { sent: false, reason: 'RESEND_API_KEY not configured' };

  const html = wrapEmailHtml(
    'Following up on your painting enquiry',
    `
    <p>Dear ${enquiry.fullName},</p>
    <p>We are following up regarding your ${enquiry.paintingType.toLowerCase()} enquiry (${enquiry.reference}) for your ${enquiry.propertyType.toLowerCase()} in ${enquiry.locality}.</p>
    ${customNote ? `<p>${customNote}</p>` : ''}
    <p>Please reply to this email or message us on WhatsApp at ${env.businessPhone} if you would like to schedule a site inspection.</p>
    `,
  );

  const result = await resend.emails.send({
    from: env.emailFrom,
    to: enquiry.email,
    subject: `Quotation Follow-Up — ${enquiry.reference}`,
    html,
  });

  return { sent: true, id: result.data?.id };
}

export async function sendAppointmentConfirmation(enquiry: IEnquiry, appointmentDate: string) {
  if (!resend) return { sent: false, reason: 'RESEND_API_KEY not configured' };

  const html = wrapEmailHtml(
    'Site Inspection Appointment Confirmed',
    `
    <p>Dear ${enquiry.fullName},</p>
    <p>Your site inspection for enquiry <strong>${enquiry.reference}</strong> has been scheduled for:</p>
    <p style="font-size:18px;font-weight:bold;color:#A65F40;">${appointmentDate}</p>
    <p>Location: ${enquiry.locality}, ${enquiry.city}</p>
    <p>If you need to reschedule, please contact us at ${env.businessPhone}.</p>
    `,
  );

  const result = await resend.emails.send({
    from: env.emailFrom,
    to: enquiry.email,
    subject: `Site Inspection Confirmed — ${enquiry.reference}`,
    html,
  });

  return { sent: true, id: result.data?.id };
}
