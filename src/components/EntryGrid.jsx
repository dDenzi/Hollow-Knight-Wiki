import EntryCard from './EntryCard';
import SkeletonCard from './SkeletonCard';

const GRID_CLASSES = 'grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';

export function SkeletonGrid({ count = 8 }) {
  return (
    <div className={GRID_CLASSES} aria-busy="true">
      {Array.from({ length: count }, (_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
}

export default function EntryGrid({ entries, summaries }) {
  return (
    <div className={GRID_CLASSES}>
      {entries.map((entry) => (
        <EntryCard
          key={`${entry.section.id}-${entry.title}`}
          title={entry.title}
          section={entry.section}
          summary={summaries[entry.title]}
        />
      ))}
    </div>
  );
}
