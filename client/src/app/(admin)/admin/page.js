'use client';

import Link from 'next/link';
import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { adminService } from '@/services';
import { errorMessage } from '@/services/api';
import { leadStatuses } from '@/lib/site';
import { useDebounce } from '@/hooks/useDebounce';
import StatusBadge from '@/components/admin/StatusBadge';

const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

export default function AdminLeadsPage() {
  const [status, setStatus] = useState('');
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const search = useDebounce(q.trim());

  const stats = useQuery({ queryKey: ['admin', 'stats'], queryFn: adminService.stats });
  const leads = useQuery({
    queryKey: ['admin', 'leads', { status, search, page }],
    queryFn: () => adminService.leads({ status: status || undefined, q: search || undefined, page, limit: 20 }),
    placeholderData: keepPreviousData,
  });

  const s = stats.data;
  const tiles = [
    ['Total', s?.total],
    ['Last 30 days', s?.last30Days],
    ['New', s?.byStatus?.NEW ?? 0],
    ['Won', s?.byStatus?.WON ?? 0],
  ];

  return (
    <>
      <h1 className="font-display text-5xl">Leads</h1>

      <dl className="mt-8 grid grid-cols-2 gap-px border border-ink/15 bg-ink/15 lg:grid-cols-4">
        {tiles.map(([label, value]) => (
          <div key={label} className="bg-white p-5">
            <dt className="label text-ink/50">{label}</dt>
            <dd className="mt-3 font-display text-4xl tabular-nums">{stats.isLoading ? '–' : value ?? 0}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by status">
          {['', ...leadStatuses].map((st) => (
            <button key={st || 'all'} type="button" className="chip" aria-pressed={status === st} onClick={() => { setStatus(st); setPage(1); }}>
              {st || 'All'}
            </button>
          ))}
        </div>
        <label className="relative block lg:w-72">
          <span className="sr-only">Search leads</span>
          <Search size={15} className="absolute left-0 top-1/2 -translate-y-1/2 text-ink/40" aria-hidden />
          <input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Name, email or company" className="field pl-6" />
        </label>
      </div>

      <div className="mt-6 overflow-x-auto border border-ink/15 bg-white">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-ink/15">
            <tr className="label text-ink/50">
              <th className="p-4 font-normal">Name</th>
              <th className="p-4 font-normal">Services</th>
              <th className="p-4 font-normal">Budget</th>
              <th className="p-4 font-normal">Status</th>
              <th className="p-4 font-normal">Received</th>
            </tr>
          </thead>
          <tbody>
            {leads.isLoading && <tr><td colSpan={5} className="p-8 text-center text-ink/50">Loading…</td></tr>}
            {leads.isError && <tr><td colSpan={5} className="p-8 text-center text-red">{errorMessage(leads.error)}</td></tr>}
            {leads.data?.items.length === 0 && <tr><td colSpan={5} className="p-8 text-center text-ink/50">No leads match.</td></tr>}
            {leads.data?.items.map((l) => (
              <tr key={l.id} className="border-b border-ink/10 last:border-0 hover:bg-paper">
                <td className="p-4">
                  <Link href={`/admin/leads/${l.id}`} className="font-medium hover:text-red">{l.name}</Link>
                  <div className="text-ink/50">{l.email}{l.company ? ` · ${l.company}` : ''}</div>
                </td>
                <td className="max-w-[240px] p-4 text-ink/70">{l.services.join(', ') || '–'}</td>
                <td className="p-4 text-ink/70">{l.budget || '–'}</td>
                <td className="p-4"><StatusBadge status={l.status} /></td>
                <td className="whitespace-nowrap p-4 text-ink/60">{fmt(l.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {leads.data && leads.data.pages > 1 && (
        <div className="mt-6 flex items-center justify-end gap-4">
          <button type="button" className="btn btn-line px-3 py-2" disabled={page <= 1} onClick={() => setPage((p) => p - 1)} aria-label="Previous page"><ChevronLeft size={14} /></button>
          <span className="label">{page} / {leads.data.pages}</span>
          <button type="button" className="btn btn-line px-3 py-2" disabled={page >= leads.data.pages} onClick={() => setPage((p) => p + 1)} aria-label="Next page"><ChevronRight size={14} /></button>
        </div>
      )}
    </>
  );
}
