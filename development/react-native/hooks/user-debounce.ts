import { useEffect, useState } from "react";

/**
 * Custom React hook to debounce a value.
 *
 * Returns a debounced version of the input value that only updates
 * after the specified delay has passed without changes.
 *
 * @template T - The type of the value to debounce.
 * @param {T} value - The value to debounce.
 * @param {number} [delay=800] - The debounce delay in milliseconds.
 * @returns {T} The debounced value.
 *
 * @example
 * const [search, setSearch] = useState('');
 * const debouncedSearch = useDebounce(search, 500);
 */
export const useDebounce = <T>(value: T, delay: number = 800) => {
  const [val, setVal] = useState<T>(value);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setVal(value);
    }, delay);

    return () => clearTimeout(timeout);
  }, [value, delay]);

  return val;
};
