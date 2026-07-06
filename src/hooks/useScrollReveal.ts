import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'

export function useScrollReveal(
  selector: string,
  options?: { once?: boolean; threshold?: number; rootMargin?: string; activeClass?: string }
): RefObject<HTMLElement | null> {
  const ref = useRef<HTMLElement>(null)
  const once = options?.once ?? true
  const threshold = options?.threshold ?? 0.2
  const rootMargin = options?.rootMargin ?? '0px 0px -80px 0px'
  const activeClass = options?.activeClass ?? 'is-visible'

  useEffect(() => {
    const root = ref.current
    if (!root) return

    const items = root.querySelectorAll(selector)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(activeClass)
            if (once) observer.unobserve(entry.target)
          } else if (!once) {
            entry.target.classList.remove(activeClass)
          }
        })
      },
      { threshold, rootMargin }
    )

    items.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [selector, once, threshold, rootMargin, activeClass])

  return ref
}
