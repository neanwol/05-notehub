declare module 'use-debounce' {
  export function useDebouncedCallback<T extends (...args: unknown[]) => unknown>(
    fn: T,
    wait?: number,
  ): (...args: Parameters<T>) => void

  export function useDebounced<T>(value: T, delay?: number): [T]

  const _default: typeof useDebouncedCallback
  export default _default
}
