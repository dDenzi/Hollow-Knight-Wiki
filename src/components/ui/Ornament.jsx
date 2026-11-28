export default function Ornament({ className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-linear-to-r from-transparent to-shell" />
      <span className="diamond accent-bg size-1.5" />
      <span className="diamond accent-bg size-3" />
      <span className="diamond accent-bg size-1.5" />
      <span className="h-px flex-1 bg-linear-to-l from-transparent to-shell" />
    </div>
  );
}
