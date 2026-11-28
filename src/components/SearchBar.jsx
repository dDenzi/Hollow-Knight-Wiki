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
        className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ash"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M10 3 L17 10 L10 17 L3 10 Z" />
        <path d="M15 15 L21 21" strokeLinecap="round" />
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
        <kbd className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 border border-shell px-2 font-display text-xs text-ash sm:block">
          /
        </kbd>
      )}
    </label>
  );
}
