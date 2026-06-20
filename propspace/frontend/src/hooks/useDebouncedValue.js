import { useEffect, useState } from 'react';

/**
 * Returns a debounced copy of `value`, only updating after `delay` ms
 * of no further changes. Used to avoid firing a network request on
 * every keystroke in search/filter inputs.
 */
export function useDebouncedValue(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    // Cleanup: cancel the pending timeout if value changes again before it fires
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
