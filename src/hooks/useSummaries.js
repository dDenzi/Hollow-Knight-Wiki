import { useEffect, useState } from 'react';
import { getSummaries } from '../services/api';

export default function useSummaries(titles, size = 480) {
  const [summaries, setSummaries] = useState({});
  const [error, setError] = useState(null);
  const key = titles.join('|');

  useEffect(() => {
    if (!key) return undefined;
    let active = true;
    setError(null);
    getSummaries(key.split('|'), size).then(
      (result) => {
        if (active) setSummaries((current) => ({ ...current, ...result }));
      },
      (failure) => {
        if (active) setError(failure);
      }
    );
    return () => {
      active = false;
    };
  }, [key, size]);

  return { summaries, error };
}
