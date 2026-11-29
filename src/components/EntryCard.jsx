import { Link } from 'react-router-dom';
import EntryImage from './ui/EntryImage';
import FavouriteButton from './ui/FavouriteButton';
import Sticker from './ui/Sticker';
import { entryPath } from '../services/urls';
import { stickerAngle, stickerFor, tiltFor } from '../utils/decor';

export default function EntryCard({ title, section, summary }) {
  const sticker = stickerFor(title);

  return (
    <article className="tilt relative" style={{ '--accent': section.hue, '--tilt': tiltFor(title) }}>
      <span className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3" aria-hidden="true" />
      <Link to={entryPath(section.id, title)} className="paper cut-a block h-full p-4 pb-6">
        <span className="stamp">{section.singular}</span>
        <EntryImage summary={summary} title={title} alt="" glyph={section.glyph} className="aspect-[4/4.6] w-full" />
        <h3 className="mt-5 text-xl font-bold leading-snug">
          <span className="hl hl-hover">{title}</span>
        </h3>
        {summary ? (
          summary.extract && <p className="mt-2 line-clamp-3 text-ink-soft">{summary.extract}</p>
        ) : (
          <div className="mt-3 space-y-2" aria-hidden="true">
            <div className="pulse h-3 w-full rounded bg-ink/10" />
            <div className="pulse h-3 w-4/5 rounded bg-ink/10" />
          </div>
        )}
      </Link>
      <FavouriteButton title={title} sectionId={section.id} className="absolute right-3 top-3 z-10" />
      {sticker && <Sticker text={sticker} angle={stickerAngle(title)} className="-right-4 top-1/3" />}
    </article>
  );
}
