import { Resend } from 'resend';

const apiKey = process.env.RESEND_API_KEY;
const from = process.env.RESEND_FROM_EMAIL ?? 'Desert Soul Tours & Properties <onboarding@resend.dev>';
const to = process.env.NOTIFICATION_EMAIL ?? 'info@capocentro.com';

/**
 * Sends an internal notification. Without RESEND_API_KEY the call is skipped and
 * the booking/contact flow still succeeds — email is a courtesy, not a dependency.
 */
export async function notify(subject: string, lines: Record<string, string | number | null | undefined>) {
  if (!apiKey) return { sent: false as const, reason: 'RESEND_API_KEY not set' };

  const rows = Object.entries(lines)
    .filter(([, value]) => value !== null && value !== undefined && value !== '')
    .map(([key, value]) => `<tr><td style="padding:6px 12px;color:#063D40;font-weight:600">${key}</td><td style="padding:6px 12px">${String(value)}</td></tr>`)
    .join('');

  try {
    const resend = new Resend(apiKey);
    await resend.emails.send({
      from,
      to,
      subject,
      html: `<div style="font-family:Inter,Arial,sans-serif;color:#063D40"><h2 style="color:#063D40;margin:0 0 12px">${subject}</h2><table>${rows}</table><p style="margin:24px 0 0;padding-top:16px;border-top:1px solid #F4DCAE;font-size:13px;letter-spacing:0.08em;text-transform:uppercase;color:#063D40">Desert Soul Tours &amp; Properties</p><p style="margin:6px 0 0;font-size:13px;color:#405461">Explore the Red Sea. Find Your Place.</p></div>`,
    });
    return { sent: true as const };
  } catch (error) {
    console.error('[email] failed:', error instanceof Error ? error.message : error);
    return { sent: false as const, reason: 'send failed' };
  }
}
