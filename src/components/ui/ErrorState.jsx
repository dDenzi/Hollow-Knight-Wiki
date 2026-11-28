import Emblem from './Emblem';
import Button from './Button';

export default function ErrorState({ message, onRetry }) {
  return (
    <div role="alert" className="mx-auto max-w-xl px-5 py-20 text-center">
      <Emblem className="mx-auto mb-6 h-16 w-14 text-shell" />
      <h2 className="text-2xl text-bone">Failed to load data</h2>
      <p className="mt-3 text-ash">{message || 'The archive did not answer.'}</p>
      {onRetry && (
        <Button onClick={onRetry} className="mt-8">
          Try again
        </Button>
      )}
    </div>
  );
}
