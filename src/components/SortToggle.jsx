const OPTIONS = [
  { id: 'asc', label: 'A to Z' },
  { id: 'desc', label: 'Z to A' }
];

export default function SortToggle({ value, onChange }) {
  return (
    <div role="group" aria-label="Sort order" className="flex gap-2">
      {OPTIONS.map((option) => (
        <button
          key={option.id}
          type="button"
          className="coin px-4"
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
