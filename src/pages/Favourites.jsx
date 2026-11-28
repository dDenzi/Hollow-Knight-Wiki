import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import EntryGrid from '../components/EntryGrid';
import useDocumentTitle from '../hooks/useDocumentTitle';
import useSummaries from '../hooks/useSummaries';
import { useFavourites } from '../context/FavouritesContext';
import { FAVOURITES_HUE, resolveSection } from '../config/sections';

export default function Favourites() {
  useDocumentTitle('Favourites');
  const { items } = useFavourites();
  const { summaries, error } = useSummaries(items.map((item) => item.title), 480);
  const entries = items.map((item) => ({ title: item.title, section: resolveSection(item.sectionId) }));

  return (
    <div style={{ '--accent': FAVOURITES_HUE }}>
      <header className="border-b border-shell">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <h1 className="text-5xl font-black sm:text-7xl">Favourites</h1>
          <p className="mt-4 max-w-2xl text-2xl text-ash">
            Entries you saved with the diamond. They stay in this browser, so they are here when you come back.
          </p>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        {items.length === 0 ? (
          <EmptyState
            title="Nothing saved yet"
            message="Press the diamond on any card or entry to keep it here."
            action={<Button to="/bosses">Browse the bosses</Button>}
          />
        ) : (
          <>
            {error && (
              <p role="alert" className="mb-6 border border-shell px-4 py-3 text-ash">
                Failed to load some descriptions and images. {error.message}
              </p>
            )}
            <EntryGrid entries={entries} summaries={summaries} />
          </>
        )}
      </div>
    </div>
  );
}
