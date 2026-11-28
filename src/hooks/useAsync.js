import { useCallback, useEffect, useState } from 'react';

export default function useAsync(task, deps) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState({ data: null, error: null, loading: true });

  useEffect(() => {
    let active = true;
    setState({ data: null, error: null, loading: true });
    task().then(
      (data) => {
        if (active) setState({ data, error: null, loading: false });
      },
      (error) => {
        if (active) setState({ data: null, error, loading: false });
      }
    );
    return () => {
      active = false;
    };
  }, [...deps, attempt]);

  const reload = useCallback(() => setAttempt((count) => count + 1), []);

  return { ...state, reload };
}
