import { useState } from 'react';

const VISITS_KEY = 'hallownest-visits';
const SESSION_KEY = 'hallownest-visit-counted';

function readVisits() {
  try {
    const stored = Number(window.localStorage.getItem(VISITS_KEY)) || 0;
    if (window.sessionStorage.getItem(SESSION_KEY)) return stored;
    const next = stored + 1;
    window.localStorage.setItem(VISITS_KEY, String(next));
    window.sessionStorage.setItem(SESSION_KEY, '1');
    return next;
  } catch {
    return 1;
  }
}

export default function useVisitCounter() {
  const [visits] = useState(readVisits);
  return visits;
}
