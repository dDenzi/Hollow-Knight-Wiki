export default function FactList({ facts }) {
  if (!facts.length) return null;

  return (
    <section className="note cut-c relative rotate-1 p-6">
      <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-3" aria-hidden="true" />
      <h2 className="text-xl font-bold">Quick facts</h2>
      <dl className="mt-4 divide-y-2 divide-dotted divide-ink/35">
        {facts.map((fact, index) => (
          <div key={`${fact.label}-${index}`} className="grid grid-cols-[110px_1fr] gap-3 py-3">
            <dt className="font-display text-sm font-bold">{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
