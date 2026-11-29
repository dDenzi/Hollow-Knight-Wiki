import useVisitCounter from '../../hooks/useVisitCounter';
import { WIKI_ORIGIN } from '../../services/urls';

const BADGES = [
  { label: 'Made with React', href: 'https://react.dev', color: '#8fc0d2' },
  { label: 'Styled with Tailwind', href: 'https://tailwindcss.com', color: '#86b36f' },
  { label: 'Data from MediaWiki', href: 'https://www.mediawiki.org/wiki/API:Main_page', color: '#f2cf5b' },
  { label: 'Fan of Team Cherry', href: 'https://www.teamcherry.com.au', color: '#d94a5e' }
];

export default function Footer() {
  const visits = useVisitCounter();
  const digits = String(visits).padStart(6, '0').split('');

  return (
    <footer className="relative mt-32 bg-cave">
      <div className="fringe-up" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="max-w-xl text-lg text-ash">
            Hallownest Archive is a fan project. Every entry is read live from the{' '}
            <a href={WIKI_ORIGIN} target="_blank" rel="noreferrer" className="link-accent text-bone">
              Hollow Knight Wiki
            </a>
            , where each page is written by its community. Hollow Knight belongs to Team Cherry.
          </p>
          <p className="mt-6 -rotate-1 font-marker text-xl text-geo">Best viewed in Hallownest, at any resolution!</p>
        </div>

        <div>
          <p className="font-display text-sm font-semibold text-ash">Visits from this browser</p>
          <div className="odometer mt-2" role="img" aria-label={`${visits} visits`}>
            {digits.map((digit, index) => (
              <span key={index}>{digit}</span>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {BADGES.map((badge) => (
              <a
                key={badge.label}
                href={badge.href}
                target="_blank"
                rel="noreferrer"
                className="badge88"
                style={{ '--b': badge.color }}
              >
                {badge.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
