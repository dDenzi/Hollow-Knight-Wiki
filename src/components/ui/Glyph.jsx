const SHAPES = {
  nail: (
    <>
      <path d="M12 2 L14.6 15 L12 22 L9.4 15 Z" />
      <path d="M6.5 15 H17.5" />
    </>
  ),
  thorn: (
    <>
      <path d="M3.5 21 L7.5 5 L11.5 21 Z" />
      <path d="M12.5 21 L16.5 3 L20.5 21 Z" />
    </>
  ),
  charm: (
    <>
      <path d="M12 2 L21 12 L12 22 L3 12 Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  arch: (
    <>
      <path d="M4 21 V9 L12 2 L20 9 V21 Z" />
      <path d="M9 21 V13.5 L12 10.5 L15 13.5 V21" />
    </>
  ),
  bookmark: <path d="M6 3 H18 V21 L12 16.5 L6 21 Z" />,
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6 L14.5 12 L12 18 L9.5 12 Z" />
    </>
  )
};

export default function Glyph({ name, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {SHAPES[name] || SHAPES.arch}
    </svg>
  );
}
