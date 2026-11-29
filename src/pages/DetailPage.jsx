import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import EntryImage from '../components/ui/EntryImage';
import ErrorState from '../components/ui/ErrorState';
import Loader from '../components/ui/Loader';
import FavouriteButton from '../components/ui/FavouriteButton';
import ArticleBody from '../components/ArticleBody';
import FactList from '../components/FactList';
import RelatedLinks from '../components/RelatedLinks';
import useAsync from '../hooks/useAsync';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { getPageDetail, getSectionTitles } from '../services/api';
import { entryPath, wikiPageUrl } from '../services/urls';
import { DEFAULT_HUE, FALLBACK_SECTION, SECTIONS } from '../config/sections';

function NeighbourLink({ title, sectionId, direction }) {
  return (
    <Link
      to={entryPath(sectionId, title)}
      className={`paper cut-b block px-5 py-4 transition-transform hover:-translate-y-1 ${
        direction === 'next' ? 'text-right' : ''
      }`}
    >
      <span className="block font-marker text-sm text-ink-soft">
        {direction === 'next' ? 'Next entry' : 'Previous entry'}
      </span>
      <span className="font-display text-lg font-bold">{title}</span>
    </Link>
  );
}

export default function DetailPage({ title, section }) {
  const { data, loading, error, reload } = useAsync(() => getPageDetail(title), [title]);
  const siblings = useAsync(
    () => (section ? getSectionTitles(section) : Promise.resolve(null)),
    [section ? section.id : 'none']
  );

  useDocumentTitle(data ? data.title : title);

  const hue = section ? section.hue : DEFAULT_HUE;
  const glyph = (section || FALLBACK_SECTION).glyph;
  const backTo = section ? `/${section.id}` : '/';
  const backLabel = section ? section.label : 'Home';

  const list = siblings.data;
  const index = list && data ? list.indexOf(data.title) : -1;
  const previous = index > 0 ? list[index - 1] : null;
  const next = index >= 0 && index < list.length - 1 ? list[index + 1] : null;

  const backLink = (
    <Link to={backTo} className="inline-flex items-center gap-2 font-display text-sm font-semibold text-ash transition-colors hover:text-bone">
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 5 L8 12 L15 19" />
      </svg>
      Back to {backLabel}
    </Link>
  );

  if (loading) {
    return (
      <div style={{ '--accent': hue }}>
        <div className="mx-auto max-w-7xl px-5 pt-12 sm:px-8">{backLink}</div>
        <Loader label="Loading…" />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ '--accent': hue }}>
        <div className="mx-auto max-w-7xl px-5 pt-12 sm:px-8">{backLink}</div>
        <ErrorState message={error.message} onRetry={reload} />
      </div>
    );
  }

  const categoryChips = data.categories.map((name) => {
    const target = SECTIONS.find((entry) => entry.category === name);
    return target ? (
      <Link key={name} to={`/${target.id}`} className="chip">
        {name}
      </Link>
    ) : (
      <span key={name} className="chip">
        {name}
      </span>
    );
  });

  return (
    <div style={{ '--accent': hue }}>
      <section>
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-12 sm:px-8">
          {backLink}
          <div className="mt-10 grid gap-12 md:grid-cols-[280px_1fr] lg:grid-cols-[340px_1fr]">
            <div className="relative mx-auto w-full max-w-xs md:max-w-none">
              <span className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3" aria-hidden="true" />
              <EntryImage
                summary={{ image: data.image }}
                title={data.title}
                glyph={glyph}
                className="aspect-[4/5] w-full -rotate-1"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h1 className="text-4xl font-black leading-tight sm:text-6xl">
                <span className="marker">{data.title}</span>
              </h1>
              {data.intro && <p className="mt-8 max-w-2xl text-2xl italic text-bone/90">{data.intro}</p>}
              {categoryChips.length > 0 && <div className="mt-6 flex flex-wrap gap-2">{categoryChips}</div>}
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <FavouriteButton title={data.title} sectionId={section ? section.id : 'wiki'} withLabel />
                <Button href={wikiPageUrl(data.title)} variant="ghost">
                  Read on the wiki
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="paper cut-a relative px-6 py-8 sm:px-10">
          <span className="tape -top-3 left-16 -rotate-2" aria-hidden="true" />
          {data.sections.length > 0 ? (
            <ArticleBody sections={data.sections} />
          ) : (
            <p className="text-ink-soft">
              This entry has no readable text yet. The wiki page may be mostly images or tables.
            </p>
          )}
        </div>
        <aside className="space-y-10 pt-2">
          <FactList facts={data.facts} />
          <RelatedLinks links={data.links} />
        </aside>
      </div>

      {(previous || next) && (
        <nav aria-label="Neighbouring entries" className="mx-auto mt-14 grid max-w-7xl gap-6 px-5 sm:grid-cols-2 sm:px-8">
          <div>{previous && <NeighbourLink title={previous} sectionId={section.id} direction="previous" />}</div>
          <div>{next && <NeighbourLink title={next} sectionId={section.id} direction="next" />}</div>
        </nav>
      )}
    </div>
  );
}
