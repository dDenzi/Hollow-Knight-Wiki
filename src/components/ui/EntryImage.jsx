import { useState } from 'react';
import Glyph from './Glyph';

export default function EntryImage({ summary, title, glyph, alt, className = '' }) {
  const [failed, setFailed] = useState(false);
  const showImage = summary && summary.image && !failed;

  return (
    <div className={`arch ${className}`}>
      {!summary && <div className="pulse absolute inset-0 bg-ink/10" aria-hidden="true" />}
      {showImage && (
        <img
          src={summary.image}
          alt={alt === undefined ? title : alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 size-full object-contain p-5 pt-10"
        />
      )}
      {summary && !showImage && (
        <Glyph name={glyph} className="absolute inset-0 m-auto size-16 text-ink/35" />
      )}
    </div>
  );
}
