const STYLES = {
  NEW: 'bg-red text-white',
  CONTACTED: 'bg-ink text-white',
  QUALIFIED: 'border border-ink text-ink',
  WON: 'bg-ink text-white ring-2 ring-red ring-offset-1',
  LOST: 'bg-ink/10 text-ink/60',
  SPAM: 'bg-ink/5 text-ink/40 line-through',
};

export default function StatusBadge({ status }) {
  return <span className={`inline-block px-2 py-1 font-label text-[9px] font-bold uppercase tracking-[0.12em] ${STYLES[status] || ''}`}>{status}</span>;
}
