import Emblem from './Emblem';
import Button from './Button';

export default function ErrorState({ message, onRetry }) {
  return (
    <div role="alert" className="mx-auto my-16 max-w-xl px-5">
      <div className="paper cut-a relative px-8 py-12 text-center">
        <span className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3" aria-hidden="true" />
        <Emblem className="mx-auto mb-5 h-16 w-14 text-ink" eye="var(--color-paper)" />
        <h2 className="text-2xl font-bold">Failed to load data</h2>
        <p className="mt-3 text-ink-soft">{message || 'The archive did not answer.'}</p>
        {onRetry && (
          <Button onClick={onRetry} className="mt-8">
            Try again
          </Button>
        )}
      </div>
    </div>
  );
}
