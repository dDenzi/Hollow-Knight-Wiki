export default function FactList({ facts }) {
  if (!facts.length) return null;

  return (
    <section className="plaque">
      <div className="plaque-body p-6">
        <h2 className="text-xl text-bone">Quick facts</h2>
        <dl className="mt-4 divide-y divide-shell">
          {facts.map((fact, index) => (
            <div key={`${fact.label}-${index}`} className="grid grid-cols-[110px_1fr] gap-3 py-3">
              <dt className="font-display text-sm text-ash">{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
