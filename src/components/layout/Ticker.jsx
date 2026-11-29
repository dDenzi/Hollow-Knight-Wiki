import { useMemo } from 'react';
import useAsync from '../../hooks/useAsync';
import { getSectionTitles } from '../../services/api';
import { shuffle } from '../../utils/decor';
import { SECTIONS } from '../../config/sections';

export default function Ticker() {
  const { data } = useAsync(() => getSectionTitles(SECTIONS[0]), []);
  const names = useMemo(() => (data ? shuffle(data).slice(0, 14) : []), [data]);

  const items = ['★ Welcome, wanderer! ★', ...names.map((name) => `✦ ${name}`)];
  const loop = [...items, ...items];

  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {loop.map((item, index) => (
          <span key={`${item}-${index}`} className="ticker-item">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
