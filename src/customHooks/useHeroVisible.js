import { useState, useEffect } from 'react'

export function useHeroVisible(isHome) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const hero = isHome && document.querySelector('.hero')
    if (!hero) {
      setIsVisible(false)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0, rootMargin: '-80px 0px 0px 0px' },
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [isHome])

  return isVisible
}
