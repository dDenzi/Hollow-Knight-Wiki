import { useFavourites } from '../../context/FavouritesContext';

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
      className={`fav-button ${withLabel ? 'border border-shell px-4 font-display text-sm tracking-wide' : ''} ${className}`}
    >
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
        <path
          d="M12 2 L21 12 L12 22 L3 12 Z"
          fill={saved ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
      {withLabel && <span>{saved ? 'Saved' : 'Save to favourites'}</span>}
    </button>
  );
}
