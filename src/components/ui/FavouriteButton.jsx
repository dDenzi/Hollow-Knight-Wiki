import { useFavourites } from '../../context/FavouritesContext';
import MaskIcon from './MaskIcon';

export default function FavouriteButton({ title, sectionId, withLabel = false, className = '' }) {
  const { isFavourite, toggle } = useFavourites();
  const saved = isFavourite(title);

  const handleClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    toggle(title, sectionId);
  };

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${title} from favourites` : `Add ${title} to favourites`}
      onClick={handleClick}
      className={`fav-button ${withLabel ? 'px-5 font-display text-sm font-bold tracking-wide' : ''} ${className}`}
    >
      <MaskIcon filled={saved} className="h-6 w-5" />
      {withLabel && <span>{saved ? 'Saved' : 'Save to favourites'}</span>}
    </button>
  );
}
