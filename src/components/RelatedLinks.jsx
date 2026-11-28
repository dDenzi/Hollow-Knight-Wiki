import { Link } from 'react-router-dom';
import { entryPath } from '../services/urls';

export default function RelatedLinks({ links }) {
  if (!links.length) return null;

  return (
    <section className="plaque">
      <div className="plaque-body p-6">
        <h2 className="text-xl text-bone">Mentioned in this entry</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {links.map((title) => (
            <li key={title}>
              <Link to={entryPath(null, title)} className="chip">
                {title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
