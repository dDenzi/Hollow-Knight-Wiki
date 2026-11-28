import { useState } from 'react';
import Glyph from './Glyph';

export default function EntryImage({ summary, title, glyph, alt, className = '' }) {
  const [failed, setFailed] = useState(false);
  const showImage = summary && summary.image && !failed;

  return (
    <div className={`gable-frame ${className}`}>
      <div className="gable-inner relative flex items-center justify-center">
        {!summary && <div className="shimmer absolute inset-0" aria-hidden="true" />}
        {showImage && (
          <img
            src={summary.image}
            alt={alt === undefined ? title : alt}
            loading="lazy"
            onError={() => setFailed(true)}
            className="absolute inset-0 size-full object-contain p-6 pt-12"
          />
        )}
        {summary && !showImage && <Glyph name={glyph} className="accent-text size-16 opacity-40" />}
      </div>
    </div>
  );
}
