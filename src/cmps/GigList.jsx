import { useEffect, useRef } from 'react'

import { GigPreview } from './GigPreview'

export function GigList({ gigs, onRemoveGig, onUpdateGig, filterBy }) {
  const selectRef1 = useRef(null)
  const selectRef2 = useRef(null)

  useEffect(() => {
    ;[selectRef1, selectRef2].forEach((ref) => {
      const select = ref.current
      if (!select) return

      const option = select.options[0]
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')

      ctx.font = getComputedStyle(select).font

      const width = ctx.measureText(option.text).width

      select.style.width = `${width}px`
    })
  }, [])

  function shouldShowActionBtns(gig) {
    return true
  }

  return (
    <section style={{ padding: '2rem' }}>
      <div>
        <h1>{filterBy.tag}</h1>

        <div className="filter-container">
          <label className="filter-label" htmlFor="select-budget">
            <select
              ref={selectRef1}
              defaultValue=""
              className="filter-select"
              id="select-budget"
            >
              <option value="" disabled hidden>
                Budget
              </option>
              <option value="value">Value</option>
              <option value="mid-range">Mid-range</option>
              <option value="high-end">High-end</option>
              <option value="custom">Custom</option>
            </select>

            <img
              style={{ height: '20px', width: '20px' }}
              src="/icons/arrow-down.png"
              alt=""
            />
          </label>

          <label className="filter-label" htmlFor="select-delivery">
            <select
              ref={selectRef2}
              defaultValue=""
              className="filter-select"
              id="select-delivery"
            >
              <option value="" disabled hidden>
                Delivery Time
              </option>
              <option value="">Express 24H</option>
              <option value="">up to 3 days</option>
              <option value="">up to 7 days</option>
              <option value="">More than 7 days</option>
            </select>

            <img
              style={{ height: '20px', width: '20px' }}
              src="/icons/arrow-down.png"
              alt=""
            />
          </label>
        </div>

        <div className="sort-container">
          <span>Sort by:</span>

          <label className="filter-label sort-label" htmlFor="sort-select">
            <select className="filter-select" id="sort-select">
              <option>Best Selling</option>
            </select>
            <img
              style={{ height: '20px', width: '20px' }}
              src="/icons/arrow-down.png"
              alt=""
            />
          </label>
        </div>

        <ul className="gig-list">
          {gigs.map((gig) => (
            <li key={gig._id}>
              <GigPreview
                gig={gig}
                onUpdateGig={onUpdateGig}
                onRemoveGig={onRemoveGig}
                shouldShowActionBtns={shouldShowActionBtns}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
