import { useEffect, useRef } from 'react';

export default function SearchBar({ value, onChange, label }) {
  const inputRef = useRef(null);

  useEffect(() => {
    const handleKey = (event) => {
      const active = document.activeElement;
      const typing = active && ['INPUT', 'TEXTAREA', 'SELECT'].includes(active.tagName);
      if (event.key === '/' && !typing) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <svg
        viewBox="0 0 24 24"
        className="pointer-events-none absolute left-4 top-1/2 size-6 -translate-y-1/2 text-ink"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="6.5" />
        <path d="M15 15 L21 21" />
      </svg>
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={label}
        autoComplete="off"
        className="search-input"
      />
      {!value && (
        <kbd className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 rounded border-2 border-ink bg-paper-dark px-2 font-display text-xs font-bold text-ink sm:block">
          /
        </kbd>
      )}
    </label>
  );
}
