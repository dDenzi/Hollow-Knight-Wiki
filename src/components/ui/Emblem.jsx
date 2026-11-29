export default function Emblem({ className = '', eye = 'var(--color-void)' }) {
  return (
    <svg viewBox="0 0 120 140" className={className} role="img" aria-label="Mask of the Knight">
      <path
        d="M60 134 C33 128 17 101 17 72 C17 58 23 46 33 40 L16 3 L52 27 C56 26 64 26 68 27 L104 3 L87 40 C97 46 103 58 103 72 C103 101 87 128 60 134 Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <ellipse cx="41" cy="77" rx="9.5" ry="15" transform="rotate(-16 41 77)" style={{ fill: eye }} />
      <ellipse cx="79" cy="77" rx="9.5" ry="15" transform="rotate(16 79 77)" style={{ fill: eye }} />
    </svg>
  );
}
