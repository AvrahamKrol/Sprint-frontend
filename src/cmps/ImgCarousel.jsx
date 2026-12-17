import { useEffect, useRef, useState } from 'react'

export const ImgCarousel = ({ children }) => {
  const scrollRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  useEffect(() => {
    const elements = scrollRef.current
    if (!elements) return

    const updateScrollState = () => {
      setCanScrollLeft(elements.scrollLeft > 1)

      setCanScrollRight(
        elements.scrollLeft + elements.clientWidth < elements.scrollWidth - 1,
      )
    }

    updateScrollState()

    const observer = new ResizeObserver(updateScrollState)
    observer.observe(elements)

    elements.addEventListener('scroll', updateScrollState)
    elements.addEventListener('load', updateScrollState, true)
    window.addEventListener('resize', updateScrollState)

    return () => {
      observer.disconnect()
      elements.removeEventListener('scroll', updateScrollState)
      elements.removeEventListener('load', updateScrollState, true)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [])

  const scrollImages = (direction) => {
    scrollRef.current?.scrollBy({
      left: direction * 300,
      behavior: 'smooth',
    })
  }
  return (
    <div className="hire-carousel">
      {canScrollLeft && <button onClick={() => scrollImages(-1)}>‹</button>}

      <div className="carousel-content" ref={scrollRef}>
        {children}
      </div>

      {canScrollRight && <button onClick={() => scrollImages(1)}>›</button>}
    </div>
  )
}
