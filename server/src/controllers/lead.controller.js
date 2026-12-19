import { prisma } from '../config/db.js';
import { created } from '../utils/ApiResponse.js';
import { logger } from '../utils/logger.js';
import { sendLeadNotification } from '../services/email.service.js';

const THANKS = "Thanks — we've got your message and will reply within one working day.";

export async function createLead(req, res) {
  const { website, ...data } = req.valid.body;
  // honeypot filled: answer like a success so bots learn nothing
  if (website) return created(res, null, THANKS);

  const lead = await prisma.lead.create({
    data: { ...data, ip: req.ip, userAgent: req.get('user-agent')?.slice(0, 255) },
  });
  sendLeadNotification(lead).catch((err) => logger.error(`Lead email failed: ${err.message}`));
  created(res, { id: lead.id }, THANKS);
}
