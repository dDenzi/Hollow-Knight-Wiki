import Emblem from './Emblem';

export default function Ornament({ className = '' }) {
  return (
    <div className={`flex items-center gap-4 text-shell ${className}`} aria-hidden="true">
      <span className="squiggle flex-1" />
      <Emblem className="h-7 w-6 text-bone" />
      <span className="squiggle flex-1" />
    </div>
  );
}
