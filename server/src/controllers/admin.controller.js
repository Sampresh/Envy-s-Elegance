import { prisma } from '../config/db.js';
import { ok } from '../utils/ApiResponse.js';

export async function stats(_req, res) {
  const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const [byStatus, last30, total] = await Promise.all([
    prisma.lead.groupBy({ by: ['status'], _count: { _all: true } }),
    prisma.lead.count({ where: { createdAt: { gte: since } } }),
    prisma.lead.count(),
  ]);
  ok(res, {
    total,
    last30Days: last30,
    byStatus: Object.fromEntries(byStatus.map((r) => [r.status, r._count._all])),
  });
}

export async function listLeads(req, res) {
  const { status, q, page, limit } = req.valid.query;
  const where = {
    ...(status && { status }),
    ...(q && {
      OR: [
        { name: { contains: q, mode: 'insensitive' } },
        { email: { contains: q, mode: 'insensitive' } },
        { company: { contains: q, mode: 'insensitive' } },
      ],
    }),
  };
  const [items, total] = await Promise.all([
    prisma.lead.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
      select: { id: true, name: true, email: true, company: true, services: true, budget: true, status: true, createdAt: true },
    }),
    prisma.lead.count({ where }),
  ]);
  ok(res, { items, total, page, pages: Math.max(1, Math.ceil(total / limit)) });
}

export async function getLead(req, res) {
  const lead = await prisma.lead.findUniqueOrThrow({ where: { id: req.valid.params.id } });
  ok(res, { lead });
}

export async function updateLead(req, res) {
  const lead = await prisma.lead.update({ where: { id: req.valid.params.id }, data: req.valid.body });
  ok(res, { lead }, 'Lead updated');
}

export async function deleteLead(req, res) {
  await prisma.lead.delete({ where: { id: req.valid.params.id } });
  ok(res, null, 'Lead deleted');
}
