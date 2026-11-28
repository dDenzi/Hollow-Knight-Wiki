export default function Loader({ label = 'Loading…' }) {
  return (
    <div role="status" className="flex flex-col items-center gap-5 py-24 text-ash">
      <span className="relative block size-10">
        <span className="diamond accent-bg absolute inset-0 animate-ping opacity-40" />
        <span className="diamond accent-bg absolute inset-2.5" />
      </span>
      <span className="font-display tracking-wide">{label}</span>
    </div>
  );
}
