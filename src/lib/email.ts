import { Resend } from 'resend';

const apiKey = process.env.RESEND_API_KEY;
const from = process.env.RESEND_FROM_EMAIL ?? 'Egypt Travel Experience <onboarding@resend.dev>';
const to = process.env.NOTIFICATION_EMAIL ?? 'info@egypttravel.com';

/**
 * Sends an internal notification. Without RESEND_API_KEY the call is skipped and
 * the booking/contact flow still succeeds — email is a courtesy, not a dependency.
 */
export async function notify(subject: string, lines: Record<string, string | number | null | undefined>) {
  if (!apiKey) return { sent: false as const, reason: 'RESEND_API_KEY not set' };

  const rows = Object.entries(lines)
    .filter(([, value]) => value !== null && value !== undefined && value !== '')
    .map(([key, value]) => `<tr><td style="padding:6px 12px;color:#0B4654;font-weight:600">${key}</td><td style="padding:6px 12px">${String(value)}</td></tr>`)
    .join('');

  try {
    const resend = new Resend(apiKey);
    await resend.emails.send({
      from,
      to,
      subject,
      html: `<div style="font-family:Inter,Arial,sans-serif"><h2 style="color:#0F5C6E">${subject}</h2><table>${rows}</table></div>`,
    });
    return { sent: true as const };
  } catch (error) {
    console.error('[email] failed:', error instanceof Error ? error.message : error);
    return { sent: false as const, reason: 'send failed' };
  }
}
