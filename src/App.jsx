import { Route, Routes, useParams } from 'react-router-dom';
import Layout from './components/layout/Layout';
import DetailPage from './pages/DetailPage';
import Favourites from './pages/Favourites';
import Home from './pages/Home';
import ListPage from './pages/ListPage';
import NotFound from './pages/NotFound';
import Wander from './pages/Wander';
import { getSection } from './config/sections';

function SectionRoute() {
  const { sectionId } = useParams();
  const section = getSection(sectionId);
  if (!section) return <NotFound />;
  return <ListPage key={section.id} section={section} />;
}

function EntryRoute() {
  const { sectionId, title } = useParams();
  const section = getSection(sectionId);
  if (!section) return <NotFound />;
  return <DetailPage key={`${section.id}-${title}`} title={title} section={section} />;
}

function WikiEntryRoute() {
  const { title } = useParams();
  return <DetailPage key={title} title={title} section={null} />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="favourites" element={<Favourites />} />
        <Route path="wander" element={<Wander />} />
        <Route path="wiki/:title" element={<WikiEntryRoute />} />
        <Route path=":sectionId" element={<SectionRoute />} />
        <Route path=":sectionId/:title" element={<EntryRoute />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
