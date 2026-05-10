import { useState, useCallback, useRef } from 'react'
export function useDebounce<T extends (...args: Parameters<T>) => void>(
  fn: T,
  delay = 300
): T {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const debounced = useCallback(
    (...args: Parameters<T>) => {
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => {
        fn(...args)
      }, delay)
    },
    [fn, delay]
  )
  return debounced as T
}
export function useDisclosure(initialState = false) {
  const [isOpen, setIsOpen] = useState(initialState)
  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])
  const toggle = useCallback(() => setIsOpen((v) => !v), [])
  return { isOpen, open, close, toggle }
}
