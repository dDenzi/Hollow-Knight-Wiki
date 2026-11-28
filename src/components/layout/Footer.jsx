import Ornament from '../ui/Ornament';
import { WIKI_ORIGIN } from '../../services/urls';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-shell">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <Ornament className="mb-8" />
        <p className="max-w-3xl text-lg text-ash">
          Hallownest Archive is a fan project. Every entry is read live from the{' '}
          <a href={WIKI_ORIGIN} target="_blank" rel="noreferrer" className="link-accent text-bone">
            Hollow Knight Wiki
          </a>
          , where each page is written by its community. Hollow Knight belongs to Team Cherry.
        </p>
      </div>
    </footer>
  );
}
