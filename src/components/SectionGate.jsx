import { Link } from 'react-router-dom';
import Glyph from './ui/Glyph';
import useAsync from '../hooks/useAsync';
import { getSectionTitles } from '../services/api';

export default function SectionGate({ section, className = '' }) {
  const { data, error } = useAsync(() => getSectionTitles(section), [section.id]);

  let count = 'Counting…';
  if (error) count = 'Count unavailable';
  else if (data) count = `${data.length} ${section.noun} recorded`;

  return (
    <Link
      to={`/${section.id}`}
      style={{ '--accent': section.hue }}
      className={`glow-card group block ${className}`}
    >
      <div className="gable-frame h-full">
        <div className="gable-inner flex h-full flex-col px-6 pb-8 pt-20">
          <Glyph name={section.glyph} className="accent-text size-12" />
          <h3 className="card-title mt-6 text-3xl font-bold transition-colors">{section.label}</h3>
          <p className="mt-3 text-xl text-ash">{section.tagline}</p>
          <p className="mt-auto pt-8 text-base text-ash">{count}</p>
        </div>
      </div>
    </Link>
  );
}
