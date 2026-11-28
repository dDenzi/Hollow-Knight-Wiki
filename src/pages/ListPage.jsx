import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import Glyph from '../components/ui/Glyph';
import EntryGrid, { SkeletonGrid } from '../components/EntryGrid';
import LetterFilter from '../components/LetterFilter';
import SearchBar from '../components/SearchBar';
import SortToggle from '../components/SortToggle';
import useAsync from '../hooks/useAsync';
import useDocumentTitle from '../hooks/useDocumentTitle';
import useSummaries from '../hooks/useSummaries';
import { getSectionTitles } from '../services/api';

const PAGE_SIZE = 24;

const normalize = (text) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

const firstLetter = (title) => {
  const letter = normalize(title).charAt(0).toUpperCase();
  return /[A-Z]/.test(letter) ? letter : '#';
};

export default function ListPage({ section }) {
  const [params, setParams] = useSearchParams();
  const [draft, setDraft] = useState(params.get('q') || '');
  const [visible, setVisible] = useState(PAGE_SIZE);

  const query = params.get('q') || '';
  const letter = params.get('letter') || '';
  const sort = params.get('sort') === 'desc' ? 'desc' : 'asc';

  useDocumentTitle(section.label);

  const { data: titles, loading, error, reload } = useAsync(() => getSectionTitles(section), [section.id]);

  const letters = useMemo(() => [...new Set((titles || []).map(firstLetter))].sort(), [titles]);

  const filtered = useMemo(() => {
    const needle = normalize(query.trim());
    const matches = (titles || []).filter(
      (title) => (!needle || normalize(title).includes(needle)) && (!letter || firstLetter(title) === letter)
    );
    return matches.sort((a, b) => (sort === 'desc' ? b.localeCompare(a) : a.localeCompare(b)));
  }, [titles, query, letter, sort]);

  const shown = filtered.slice(0, visible);
  const { summaries, error: summariesError } = useSummaries(shown, 480);

  const updateParams = (patch) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });
    setParams(next, { replace: true });
    setVisible(PAGE_SIZE);
  };

  const handleSearch = (value) => {
    setDraft(value);
    updateParams({ q: value });
  };

  const clearFilters = () => {
    setDraft('');
    updateParams({ q: '', letter: '' });
  };

  const hasFilters = Boolean(query || letter);
  const ready = !loading && !error;

  return (
    <div style={{ '--accent': section.hue }}>
      <header className="relative overflow-hidden border-b border-shell">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(600px 300px at 85% 0%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 70%)'
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto flex max-w-7xl items-end gap-8 px-5 py-14 sm:px-8 sm:py-20">
          <Glyph name={section.glyph} className="accent-text hidden size-24 shrink-0 sm:block" />
          <div>
            <h1 className="text-5xl font-black sm:text-7xl">{section.label}</h1>
            <p className="mt-4 max-w-2xl text-2xl text-ash">{section.blurb}</p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <div className="plaque">
          <div className="plaque-body space-y-5 p-5 sm:p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              <div className="flex-1">
                <SearchBar value={draft} onChange={handleSearch} label={section.searchLabel} />
              </div>
              <SortToggle value={sort} onChange={(value) => updateParams({ sort: value === 'desc' ? 'desc' : '' })} />
            </div>
            {letters.length > 0 && (
              <LetterFilter letters={letters} active={letter} onSelect={(value) => updateParams({ letter: value })} />
            )}
          </div>
        </div>

        <div className="mt-8 flex min-h-8 flex-wrap items-center justify-between gap-3 text-ash" aria-live="polite">
          {loading && <span role="status">Loading…</span>}
          {ready && (
            <span>
              Showing {shown.length} of {filtered.length} {hasFilters ? `matching ${section.noun}` : section.noun}
            </span>
          )}
          {hasFilters && (
            <button type="button" onClick={clearFilters} className="link-accent hover:text-bone">
              Clear filters
            </button>
          )}
        </div>

        <div className="mt-6">
          {loading && <SkeletonGrid />}
          {error && <ErrorState message={error.message} onRetry={reload} />}
          {ready && filtered.length === 0 && (
            <EmptyState
              title="No entry carries that name"
              message="Try fewer letters or clear the filters."
              action={
                <Button variant="ghost" onClick={clearFilters}>
                  Clear filters
                </Button>
              }
            />
          )}
          {ready && filtered.length > 0 && (
            <>
              {summariesError && (
                <p role="alert" className="mb-6 border border-shell px-4 py-3 text-ash">
                  Failed to load some descriptions and images. {summariesError.message}
                </p>
              )}
              <EntryGrid entries={shown.map((title) => ({ title, section }))} summaries={summaries} />
              {filtered.length > visible && (
                <div className="mt-14 text-center">
                  <Button variant="ghost" onClick={() => setVisible((count) => count + PAGE_SIZE)}>
                    Show more entries
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
