import Glyph from './Glyph';

export default function EmptyState({ title, message, action }) {
  return (
    <div className="mx-auto my-16 max-w-xl px-5">
      <div className="paper cut-b relative px-8 py-12 text-center">
        <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-2" aria-hidden="true" />
        <Glyph name="arch" className="mx-auto mb-5 size-14 text-ink/60" />
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="mt-3 text-ink-soft">{message}</p>
        {action && <div className="mt-8">{action}</div>}
      </div>
    </div>
  );
}
