import { Link } from 'react-router-dom';
import EntryImage from './ui/EntryImage';
import FavouriteButton from './ui/FavouriteButton';
import { entryPath } from '../services/urls';

export default function EntryCard({ title, section, summary }) {
  return (
    <article className="glow-card relative" style={{ '--accent': section.hue }}>
      <Link to={entryPath(section.id, title)} className="plaque block h-full">
        <div className="plaque-body flex h-full flex-col p-4 pb-6">
          <EntryImage
            summary={summary}
            title={title}
            alt=""
            glyph={section.glyph}
            className="aspect-[4/4.6] w-full"
          />
          <h3 className="card-title mt-5 text-xl font-bold leading-snug transition-colors">{title}</h3>
          {summary ? (
            summary.extract && <p className="mt-2 line-clamp-3 text-ash">{summary.extract}</p>
          ) : (
            <div className="mt-3 space-y-2" aria-hidden="true">
              <div className="shimmer h-3 w-full" />
              <div className="shimmer h-3 w-4/5" />
            </div>
          )}
        </div>
      </Link>
      <FavouriteButton title={title} sectionId={section.id} className="absolute right-3 top-3" />
    </article>
  );
}
