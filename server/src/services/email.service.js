import { transporter } from '../config/mailer.js';
import { env } from '../config/env.js';
import { logger } from '../utils/logger.js';
import { escapeHtml as e } from '../lib/escapeHtml.js';

const shell = (title, body) => `<!doctype html><html><body style="margin:0;background:#f4f2ee;font-family:Helvetica,Arial,sans-serif;color:#0b0b0b">
<table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table width="560" cellpadding="0" cellspacing="0" style="background:#fff;border-top:4px solid #d4141c">
<tr><td style="padding:28px 32px 8px;font-family:Georgia,serif;font-size:22px">${e(title)}</td></tr>
<tr><td style="padding:8px 32px 32px;font-size:14px;line-height:1.6">${body}</td></tr>
</table>
<p style="font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#777">Envy's Elegance · Kathmandu</p>
</td></tr></table></body></html>`;

async function send({ to, subject, html, text, replyTo }) {
  if (!transporter) {
    logger.info(`[email:dev] to=${to} subject="${subject}"\n${text}`);
    return;
  }
  await transporter.sendMail({ from: `"${env.fromName}" <${env.fromEmail}>`, to, subject, html, text, replyTo });
}

export async function sendLeadNotification(lead) {
  const to = env.leadNotifyEmail;
  if (!to) return logger.warn('LEAD_NOTIFY_EMAIL not set: skipping lead notification');
  const rows = [
    ['Name', lead.name],
    ['Email', lead.email],
    ['Phone', lead.phone],
    ['Company', lead.company],
    ['Services', lead.services.join(', ')],
    ['Budget', lead.budget],
    ['From page', lead.source],
  ].filter(([, v]) => v);
  const html = shell(
    'New project enquiry',
    `<table cellpadding="6" style="font-size:14px">${rows.map(([k, v]) => `<tr><td style="color:#777">${k}</td><td>${e(v)}</td></tr>`).join('')}</table>
     <p style="white-space:pre-wrap;border-left:2px solid #d4141c;padding-left:12px">${e(lead.message)}</p>
     <p><a href="${env.clientUrl}/admin/leads/${lead.id}" style="color:#d4141c">Open in admin →</a></p>`,
  );
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\n${lead.message}\n\n${env.clientUrl}/admin/leads/${lead.id}`;
  await send({ to, subject: `New enquiry: ${lead.name}`, html, text, replyTo: lead.email });
}

export async function sendPasswordReset(user, token) {
  const url = `${env.clientUrl}/reset-password?token=${encodeURIComponent(token)}`;
  const html = shell(
    'Reset your password',
    `<p>Hi ${e(user.name)},</p><p>Use the link below to set a new password. It expires in 1 hour and works once.</p>
     <p><a href="${url}" style="display:inline-block;background:#0b0b0b;color:#fff;padding:12px 20px;text-decoration:none">Set a new password</a></p>
     <p style="color:#777">If you did not ask for this, you can ignore this email.</p>`,
  );
  await send({ to: user.email, subject: 'Reset your password', html, text: `Reset your password: ${url}\nThis link expires in 1 hour.` });
}
