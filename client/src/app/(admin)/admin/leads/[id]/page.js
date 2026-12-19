'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { adminService } from '@/services';
import { errorMessage } from '@/services/api';
import { leadStatuses } from '@/lib/site';
import StatusBadge from '@/components/admin/StatusBadge';

export default function LeadDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const qc = useQueryClient();
  const [notes, setNotes] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const q = useQuery({ queryKey: ['admin', 'lead', id], queryFn: () => adminService.lead(id) });
  const lead = q.data?.lead;
  useEffect(() => { if (lead) setNotes(lead.notes || ''); }, [lead]);

  const invalidate = () => qc.invalidateQueries({ queryKey: ['admin'] });
  const update = useMutation({ mutationFn: (body) => adminService.updateLead(id, body), onSuccess: invalidate });
  const remove = useMutation({
    mutationFn: () => adminService.deleteLead(id),
    onSuccess: () => { invalidate(); router.replace('/admin'); },
  });

  if (q.isLoading) return <p className="label text-ink/50">Loading…</p>;
  if (q.isError) return <p className="text-red">{errorMessage(q.error)}</p>;

  const rows = [
    ['Email', <a key="e" href={`mailto:${lead.email}`} className="hover:text-red">{lead.email}</a>],
    ['Phone', lead.phone && <a key="p" href={`tel:${lead.phone}`} className="hover:text-red">{lead.phone}</a>],
    ['Company', lead.company],
    ['Services', lead.services.join(', ')],
    ['Budget', lead.budget],
    ['Sent from', lead.source],
    ['Received', new Date(lead.createdAt).toLocaleString('en-GB')],
  ].filter(([, v]) => v);

  return (
    <>
      <Link href="/admin" className="label inline-flex items-center gap-2 text-ink/60 hover:text-red"><ArrowLeft size={13} /> All leads</Link>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <h1 className="font-display text-5xl">{lead.name}</h1>
        <StatusBadge status={lead.status} />
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          <dl className="divide-y divide-ink/10 border border-ink/15 bg-white">
            {rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[8rem_1fr] gap-4 p-4 text-sm">
                <dt className="label pt-0.5 text-ink/50">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="border border-ink/15 bg-white p-6">
            <p className="label text-ink/50">Message</p>
            <p className="mt-4 whitespace-pre-wrap leading-relaxed">{lead.message}</p>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="border border-ink/15 bg-white p-6">
            <p className="label text-ink/50">Status</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {leadStatuses.map((s) => (
                <button key={s} type="button" className="chip" aria-pressed={lead.status === s} disabled={update.isPending} onClick={() => update.mutate({ status: s })}>
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="border border-ink/15 bg-white p-6">
            <label htmlFor="notes" className="label text-ink/50">Private notes</label>
            <textarea id="notes" rows={6} value={notes} onChange={(e) => setNotes(e.target.value)} className="field mt-2 resize-y" placeholder="Calls, quotes, next steps…" />
            <button type="button" className="btn btn-ink mt-4 w-full" disabled={update.isPending || notes === (lead.notes || '')} onClick={() => update.mutate({ notes: notes || null })}>
              {update.isPending ? 'Saving…' : 'Save notes'}
            </button>
            {update.isError && <p className="mt-3 text-sm text-red" role="alert">{errorMessage(update.error)}</p>}
          </div>
          <div className="border border-red/30 bg-white p-6">
            {confirmDelete ? (
              <div className="space-y-3">
                <p className="text-sm">Delete this lead for good?</p>
                <div className="flex gap-2">
                  <button type="button" className="btn btn-red flex-1 px-3" disabled={remove.isPending} onClick={() => remove.mutate()}>Delete</button>
                  <button type="button" className="btn btn-line flex-1 px-3" onClick={() => setConfirmDelete(false)}>Cancel</button>
                </div>
                {remove.isError && <p className="text-sm text-red" role="alert">{errorMessage(remove.error)}</p>}
              </div>
            ) : (
              <button type="button" className="label inline-flex items-center gap-2 text-red" onClick={() => setConfirmDelete(true)}>
                <Trash2 size={13} /> Delete lead
              </button>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
