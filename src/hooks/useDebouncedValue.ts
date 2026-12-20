import { useEffect, useState } from 'react';

// Returns `value` only after it has stopped changing for `delay` ms
export function useDebouncedValue<T>(value: T, delay = 500): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    // Cleanup: every new value cancels the pending timer, so only the last one fires
    return () => clearTimeout(t);
  }, [value, delay]);

  return debounced;
}
