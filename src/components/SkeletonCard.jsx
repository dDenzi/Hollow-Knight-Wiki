import EntryImage from './ui/EntryImage';

export default function SkeletonCard() {
  return (
    <div className="paper cut-a p-4 pb-6" aria-hidden="true">
      <EntryImage glyph="arch" className="aspect-[4/4.6] w-full" />
      <div className="pulse mt-5 h-5 w-3/4 rounded bg-ink/10" />
      <div className="mt-4 space-y-2">
        <div className="pulse h-3 w-full rounded bg-ink/10" />
        <div className="pulse h-3 w-4/5 rounded bg-ink/10" />
      </div>
    </div>
  );
}
