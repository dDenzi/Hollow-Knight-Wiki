import Emblem from './Emblem';

export default function Loader({ label = 'Loading…' }) {
  return (
    <div role="status" className="flex flex-col items-center gap-5 py-24 text-ash">
      <Emblem className="bob h-16 w-14 text-bone" />
      <span className="font-display text-lg tracking-wide">{label}</span>
    </div>
  );
}
