export default function LetterFilter({ letters, active, onSelect }) {
  return (
    <div role="group" aria-label="Filter by first letter" className="flex flex-wrap gap-2">
      <button type="button" className="coin" aria-pressed={active === ''} onClick={() => onSelect('')}>
        All
      </button>
      {letters.map((letter) => (
        <button
          key={letter}
          type="button"
          className="coin"
          aria-pressed={active === letter}
          onClick={() => onSelect(active === letter ? '' : letter)}
        >
          {letter}
        </button>
      ))}
    </div>
  );
}
