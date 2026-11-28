import Glyph from './Glyph';

export default function EmptyState({ title, message, action }) {
  return (
    <div className="mx-auto max-w-xl px-5 py-20 text-center">
      <Glyph name="arch" className="mx-auto mb-6 size-14 text-shell" />
      <h2 className="text-2xl text-bone">{title}</h2>
      <p className="mt-3 text-ash">{message}</p>
      {action && <div className="mt-8">{action}</div>}
    </div>
  );
}
