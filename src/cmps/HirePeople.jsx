import { useEffect, useRef, useState } from 'react'

export const HirePeople = () => {
  const imagesRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  useEffect(() => {
    console.log('HirePeople mounted')
    const elImages = imagesRef.current
    console.log('Element:', elImages)
    if (!elImages) return

    const updateScrollState = () => {
      console.log({
        clientWidth: elImages.clientWidth,
        scrollWidth: elImages.scrollWidth,
        scrollLeft: elImages.scrollLeft,
      })
      setCanScrollLeft(elImages.scrollLeft > 1)

      setCanScrollRight(
        elImages.scrollLeft + elImages.clientWidth < elImages.scrollWidth - 1,
      )
    }

    updateScrollState()

    const observer = new ResizeObserver(updateScrollState)
    observer.observe(elImages)

    elImages.addEventListener('scroll', updateScrollState)
    window.addEventListener('resize', updateScrollState)

    return () => {
      observer.disconnect()
      elImages.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [])

  const scrollImages = (direction) => {
    imagesRef.current?.scrollBy({
      left: direction * 300,
      behavior: 'smooth',
    })
  }

  return (
    <section className="hire-section">
      <h3>Hire people, not profiles</h3>
      <p>
        Meet the people behind the work. Discover their expertise, perspectives,
        and what it's like to work with them.
      </p>
      <div className="hire-carousel">
        {canScrollLeft && (
          <button
            className="carousel-btn"
            type="button"
            onClick={() => scrollImages(-1)}
          >
            ‹
          </button>
        )}
        <div className="hire-img-section" ref={imagesRef}>
          <div className="hire-person-card">
            <img
              src="https://res.cloudinary.com/cdttbpyf/image/upload/v1797453772/claire-card-fig.webp"
              alt="Claire image"
            />
            <div className="hire-person-info">
              <span className="fullname">Claire Bacardi</span>
              <span className="role">UGC Creator</span>
              <span className="desc">
                Hear how Claire's video ads for brands led to a TV spot and a
                news share.
              </span>
            </div>
          </div>

          <div className="hire-person-card">
            <img
              src="https://res.cloudinary.com/cdttbpyf/image/upload/v1797453772/elliott-ai-card-fig.webp"
              alt="Elliott image"
            />
            <div className="hire-person-info">
              <span className="fullname">Elliott Johnson</span>
              <span className="role">AI Services</span>
              <span className="desc">
                Learn how Elliot builds AI around your process and stays until
                it works.
              </span>
            </div>
          </div>

          <div className="hire-person-card">
            <img
              src="https://res.cloudinary.com/cdttbpyf/image/upload/v1797453772/josh-card-fig.webp"
              alt="Josh"
            />
            <div className="hire-person-info">
              <span className="fullname">Josh Okungbaiye</span>
              <span className="role">Digital Marketer</span>
              <span className="desc">
                See how Josh used empathy and social ads to take an education
                brand to 4,000+ students.
              </span>
            </div>
          </div>
        </div>

        {canScrollRight && (
          <button
            className="carousel-btn"
            type="button"
            onClick={() => scrollImages(1)}
          >
            ›
          </button>
        )}
      </div>
    </section>
  )
}
