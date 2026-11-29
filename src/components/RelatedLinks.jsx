import { Link } from 'react-router-dom';
import { entryPath } from '../services/urls';

export default function RelatedLinks({ links }) {
  if (!links.length) return null;

  return (
    <section className="paper cut-a relative -rotate-1 p-6">
      <span className="tape -top-3 right-8 rotate-6" aria-hidden="true" />
      <h2 className="text-xl font-bold">Mentioned in this entry</h2>
      <ul className="mt-4 flex flex-wrap gap-2">
        {links.map((title) => (
          <li key={title}>
            <Link to={entryPath(null, title)} className="chip">
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
