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
    <Link to={`/${section.id}`} style={{ '--accent': section.hue }} className={`gate ${className}`}>
      <div className="flex h-full min-h-[24rem] flex-col px-8 pb-10 pt-24">
        <Glyph name={section.glyph} className="size-14 text-ink" />
        <h3 className="mt-6 text-3xl font-black">{section.label}</h3>
        <p className="mt-3 text-xl font-semibold text-ink-soft">{section.tagline}</p>
        <p className="mt-auto pt-8 font-marker text-sm">{count}</p>
      </div>
    </Link>
  );
}
