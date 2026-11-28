import Button from '../components/ui/Button';
import Emblem from '../components/ui/Emblem';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('Page not found');

  return (
    <div className="mx-auto max-w-xl px-5 py-28 text-center">
      <Emblem className="mx-auto mb-8 h-24 w-20 text-shell" />
      <h1 className="text-4xl font-black">Nothing lives here</h1>
      <p className="mt-4 text-xl text-ash">This path leads nowhere. Head back up to Dirtmouth and pick another way down.</p>
      <Button to="/" className="mt-10">
        Back to the home page
      </Button>
    </div>
  );
}
