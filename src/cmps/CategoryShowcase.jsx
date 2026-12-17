import { useEffect, useRef, useState } from 'react'

const categories = [
  'Graphics & Design',
  'Programming & Tech',
  'Digital Marketing',
  'Writing & Translation',
  'Video & Animation',
  'AI Services',
  'Music & Audio',
]

const columns = [
  [
    {
      title: 'Image Editing',
      image:
        'https://res.cloudinary.com/cdttbpyf/image/upload/v1797451782/01-editing-1.webp',
      size: 'large',
    },
    {
      title: 'Architecture & Building Design',
      image:
        'https://res.cloudinary.com/cdttbpyf/image/upload/v1797451782/02-architecture-building-design.webp',
      size: 'medium',
    },
    {
      title: 'Thumbnails Design',
      image:
        'https://res.cloudinary.com/cdttbpyf/image/upload/v1797451781/03-thumbnails-design.webp',
      size: 'large',
    },
  ],
  [
    {
      title: 'Vector Tracing',
      image:
        'https://res.cloudinary.com/cdttbpyf/image/upload/v1797451781/04-tracing-1.webp',
      size: 'small',
    },
    {
      title: '3D Modeling & Rendering',
      image:
        'https://res.cloudinary.com/cdttbpyf/image/upload/v1797451782/05-3d-rendering-1.webp',
      size: 'medium',
    },
    {
      title: 'Business Cards & Stationery',
      image:
        'https://res.cloudinary.com/cdttbpyf/image/upload/v1797451782/06-business-cards-stationery.webp',
      size: 'large',
    },
  ],
  [
    {
      title: 'Logo Design',
      image:
        'https://res.cloudinary.com/cdttbpyf/image/upload/v1797451782/07-logo-design.webp',
      size: 'medium',
    },
    {
      title: 'Brand Style Guides',
      image:
        'https://res.cloudinary.com/cdttbpyf/image/upload/v1797451782/08-brand-guides.webp',
      size: 'large',
    },
    {
      title: 'Website Design',
      image:
        'https://res.cloudinary.com/cdttbpyf/image/upload/v1797451782/09-website-design.jpg',
      size: 'medium',
    },
  ],
  [
    {
      title: 'Book Cover Design',
      image:
        'https://res.cloudinary.com/cdttbpyf/image/upload/v1797451782/10-book-design-1.webp',
      size: 'large',
    },
    {
      title: 'UX Design',
      image:
        'https://res.cloudinary.com/cdttbpyf/image/upload/v1797451782/11-ux-design.webp',
      size: 'medium',
    },
    {
      title: 'Illustration',
      image:
        'https://res.cloudinary.com/cdttbpyf/image/upload/v1797451783/12-illustration.webp',
      size: 'large',
    },
  ],
]

export function CategoryShowcase() {
  const [activeCategory, setActiveCategory] = useState(categories[0])
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)
  const tabsRef = useRef(null)

  useEffect(() => {
    const tabs = tabsRef.current
    if (!tabs) return

    const updateScrollState = () => {
      setCanScrollLeft(tabs.scrollLeft > 1)

      setCanScrollRight(
        tabs.scrollLeft + tabs.clientWidth < tabs.scrollWidth - 1,
      )
    }

    updateScrollState()

    const observer = new ResizeObserver(updateScrollState)
    observer.observe(tabs)

    tabs.addEventListener('scroll', updateScrollState)
    window.addEventListener('resize', updateScrollState)

    return () => {
      observer.disconnect()
      tabs.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [])

  const scrollTabs = (direction) => {
    tabsRef.current?.scrollBy({
      left: direction * 250,
      behavior: 'smooth',
    })
  }

  return (
    <section className="category-showcase">
      <div className="category-tabs-wrapper">
        {canScrollLeft && (
          <button
            className="tabs-scroll-btn prev"
            onClick={() => scrollTabs(-1)}
          >
            ‹
          </button>
        )}

        <nav className="category-tabs" ref={tabsRef}>
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? 'active' : ''}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </nav>

        {canScrollRight && (
          <button
            className="tabs-scroll-btn next"
            onClick={() => scrollTabs(1)}
          >
            ›
          </button>
        )}
      </div>

      <div className="category-columns">
        {columns.map((column, idx) => (
          <div className="category-column" key={idx}>
            {column.map((item) => (
              <article
                className={`category-card  ${item.size}`}
                key={item.title}
              >
                <img src={item.image} alt={item.title} />
                <h4>{item.title}</h4>
              </article>
            ))}
          </div>
        ))}
      </div>

      <button className="explore-category-btn">Explore category</button>
    </section>
  )
}
