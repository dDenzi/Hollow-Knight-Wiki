import Button from './ui/Button';
import EntryImage from './ui/EntryImage';
import ErrorState from './ui/ErrorState';
import Loader from './ui/Loader';
import useAsync from '../hooks/useAsync';
import useSummaries from '../hooks/useSummaries';
import { pickRandomEntry } from '../services/api';
import { entryPath } from '../services/urls';
import { SECTIONS } from '../config/sections';

export default function FeaturedEntry() {
  const { data: pick, error, reload } = useAsync(() => pickRandomEntry(SECTIONS), []);
  const { summaries } = useSummaries(pick ? [pick.title] : [], 720);

  if (error) return <ErrorState message={error.message} onRetry={reload} />;
  if (!pick) return <Loader label="Loading…" />;

  const summary = summaries[pick.title];

  return (
    <div className="plaque" style={{ '--accent': pick.section.hue }}>
      <div className="plaque-body grid items-center gap-8 p-6 sm:p-10 md:grid-cols-[260px_1fr]">
        <EntryImage
          summary={summary}
          title={pick.title}
          glyph={pick.section.glyph}
          className="mx-auto aspect-[4/4.6] w-full max-w-[260px]"
        />
        <div>
          <p className="accent-text font-display text-lg">Chosen at random from {pick.section.label.toLowerCase()}</p>
          <h3 className="mt-2 text-4xl font-black">{pick.title}</h3>
          {summary && summary.extract && <p className="mt-4 max-w-2xl text-xl text-ash">{summary.extract}</p>}
          <div className="mt-8 flex flex-wrap gap-4">
            <Button to={entryPath(pick.section.id, pick.title)}>Read this entry</Button>
            <Button variant="ghost" onClick={reload}>
              Show another
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
