import EntryImage from './ui/EntryImage';

export default function SkeletonCard() {
  return (
    <div className="plaque" aria-hidden="true">
      <div className="plaque-body p-4 pb-6">
        <EntryImage glyph="arch" className="aspect-[4/4.6] w-full" />
        <div className="shimmer mt-5 h-5 w-3/4" />
        <div className="mt-4 space-y-2">
          <div className="shimmer h-3 w-full" />
          <div className="shimmer h-3 w-4/5" />
        </div>
      </div>
    </div>
  );
}
