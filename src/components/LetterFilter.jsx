export default function LetterFilter({ letters, active, onSelect }) {
  return (
    <div role="group" aria-label="Filter by first letter" className="flex flex-wrap gap-1.5">
      <button type="button" className="letter px-3" aria-pressed={active === ''} onClick={() => onSelect('')}>
        All
      </button>
      {letters.map((letter) => (
        <button
          key={letter}
          type="button"
          className="letter"
          aria-pressed={active === letter}
          onClick={() => onSelect(active === letter ? '' : letter)}
        >
          {letter}
        </button>
      ))}
    </div>
  );
}
