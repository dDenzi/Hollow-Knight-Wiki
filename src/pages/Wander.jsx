import { Navigate } from 'react-router-dom';
import ErrorState from '../components/ui/ErrorState';
import Loader from '../components/ui/Loader';
import useAsync from '../hooks/useAsync';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { pickRandomEntry } from '../services/api';
import { entryPath } from '../services/urls';
import { SECTIONS } from '../config/sections';

export default function Wander() {
  useDocumentTitle('Wander');
  const { data, error, reload } = useAsync(() => pickRandomEntry(SECTIONS), []);

  if (data) return <Navigate to={entryPath(data.section.id, data.title)} replace />;
  if (error) return <ErrorState message={error.message} onRetry={reload} />;
  return <Loader label="Finding an entry…" />;
}
