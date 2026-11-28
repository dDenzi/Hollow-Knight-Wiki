const OPTIONS = [
  { id: 'asc', label: 'A to Z' },
  { id: 'desc', label: 'Z to A' }
];

export default function SortToggle({ value, onChange }) {
  return (
    <div role="group" aria-label="Sort order" className="flex">
      {OPTIONS.map((option) => (
        <button
          key={option.id}
          type="button"
          className="letter px-4 first:border-r-0"
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
