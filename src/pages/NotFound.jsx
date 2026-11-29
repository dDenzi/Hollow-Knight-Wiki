import Button from '../components/ui/Button';
import Emblem from '../components/ui/Emblem';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('Page not found');

  return (
    <div className="mx-auto my-24 max-w-xl px-5">
      <div className="paper cut-a relative px-8 py-14 text-center">
        <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-3" aria-hidden="true" />
        <Emblem className="mx-auto mb-6 h-24 w-20 text-ink" eye="var(--color-paper)" />
        <h1 className="text-4xl font-black">Nothing lives here</h1>
        <p className="mt-4 text-xl text-ink-soft">
          This path leads nowhere. Head back up to Dirtmouth and pick another way down.
        </p>
        <Button to="/" className="mt-10">
          Back to the home page
        </Button>
      </div>
    </div>
  );
}
