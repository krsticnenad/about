import { useEffect, useState } from "react";

/**
 * Custom hook that debounces a value. It delays updating the returned value until after the specified delay
 * has passed since the last change to the `value` input.
 *
 * This is useful for optimizing performance by reducing the frequency of updates to a state or props
 * (e.g., in search inputs, filtering, etc.).
 *
 * @param {T} value - The value that needs to be debounced.
 * @param {number} [delay=800] - The debounce delay in milliseconds. Defaults to 800ms if not specified.
 * @returns {T} - The debounced value that is updated after the specified delay.
 *
 * @example
 * const debouncedSearchTerm = useDebounce(searchTerm, 500);
 */
export const useDebounce = <T>(value: T, delay: number = 800) => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timeout);
  }, [value, delay]);

  return debouncedValue;
};
