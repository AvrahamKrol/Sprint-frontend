import { useState, useEffect } from 'react'

export function FilterByCategory({ filterBy, setFilterBy }) {
  const [openFilter, setOpenFilter] = useState(null)
  const [openSort, setOpenSort] = useState(false)

  useEffect(() => {
    function handleClickOutside(ev) {
      const clickedInsideFilter = ev.target.closest('.filter-div')

      if (!clickedInsideFilter) {
        setOpenFilter(null)
        setOpenSort(false)
      }
    }

    document.addEventListener('pointerdown', handleClickOutside)

    return () => {
      document.removeEventListener('pointerdown', handleClickOutside)
    }
  }, [])

  function onToggleFilter(filter) {
    setOpenFilter((prev) => (prev === filter ? null : filter))
  }

  function onDelivery(value) {
    setFilterBy({ ...filterBy, deliveryTime: value })
  }

  function onBudget(value) {
    setFilterBy({ ...filterBy, budget: value })
  }

  function onSort(value) {
    setFilterBy({ ...filterBy, sortBy: value })
  }

  return (
    <section>
      <div className="filter-container">
        <div className="filter-div">
          <label
            className="filter-label"
            htmlFor="select-budget"
            onClick={() => onToggleFilter('budget')}
          >
            <button className="filter-select">Budget</button>
            <img
              style={{ height: '20px', width: '20px' }}
              src="/icons/arrow-down.png"
              alt=""
            />
          </label>

          {openFilter === 'budget' && (
            <div className="tags-option-place tags-option">
              <label>
                <input
                  type="radio"
                  name="budget"
                  value="under-50"
                  checked={filterBy.budget === 'under-50'}
                  onChange={(ev) => onBudget(ev.target.value)}
                />
                Under 50
              </label>
              <label>
                <input
                  type="radio"
                  name="budget"
                  checked={filterBy.budget === 'under-100'}
                  value="under-100"
                  onChange={(ev) => onBudget(ev.target.value)}
                />
                50-100
              </label>
              <label>
                <input
                  type="radio"
                  name="budget"
                  checked={filterBy.budget === 'over-100'}
                  value="over-100"
                  onChange={(ev) => onBudget(ev.target.value)}
                />
                Over 100
              </label>
              <label>
                <input
                  type="radio"
                  name="budget"
                  value="all"
                  checked={!filterBy.budget || filterBy.budget === 'all'}
                  onChange={(ev) => onBudget(ev.target.value)}
                />
                Clear All
              </label>
            </div>
          )}
        </div>
        <div className="filter-div">
          <label
            className="filter-label"
            htmlFor="select-delivery"
            onClick={() => onToggleFilter('delivery')}
          >
            <button className="filter-select">Delivery Time</button>
            <img
              style={{ height: '20px', width: '20px' }}
              src="/icons/arrow-down.png"
            />
          </label>

          {openFilter === 'delivery' && (
            <div className="tags-option-place tags-option">
              <label>
                <input
                  type="radio"
                  name="delivery"
                  checked={filterBy.deliveryTime === 'express'}
                  value="express"
                  onChange={(ev) => onDelivery(ev.target.value)}
                />
                Express 24H
              </label>
              <label>
                <input
                  type="radio"
                  name="delivery"
                  checked={filterBy.deliveryTime === '3-days'}
                  value="3-days"
                  onChange={(ev) => onDelivery(ev.target.value)}
                />
                up to 3 days
              </label>
              <label>
                <input
                  type="radio"
                  name="delivery"
                  checked={filterBy.deliveryTime === '7-days'}
                  value="7-days"
                  onChange={(ev) => onDelivery(ev.target.value)}
                />
                up to 7 days
              </label>
              <label>
                <input
                  type="radio"
                  name="delivery"
                  checked={filterBy.deliveryTime === 'over-7-days'}
                  value="over-7-days"
                  onChange={(ev) => onDelivery(ev.target.value)}
                />
                Over 7 days
              </label>
              <label>
                <input
                  type="radio"
                  name="delivery"
                  checked={
                    !filterBy.deliveryTime || filterBy.deliveryTime === 'all'
                  }
                  value="all"
                  onChange={(ev) => onDelivery(ev.target.value)}
                />
                Clear All
              </label>
            </div>
          )}
        </div>
      </div>

      <div className="sort-container">
        <div className="filter-div">
          <label
            className="filter-label"
            htmlFor="select-delivery"
            onClick={() => setOpenSort(!openSort)}
          >
            <button className="filter-select">Sort By</button>
            <img
              style={{ height: '20px', width: '20px' }}
              src="/icons/arrow-down.png"
            />
          </label>

          {openSort && (
            <div className="sort-option-place tags-option">
              <label>
                <input
                  type="radio"
                  name="sort"
                  checked={filterBy.sortBy === 'new'}
                  value="new"
                  onChange={(ev) => onSort(ev.target.value)}
                />
                Most Rated Gigs
              </label>
              <label>
                <input
                  type="radio"
                  name="sort"
                  checked={filterBy.sortBy === 'high-to-low'}
                  value="high-to-low"
                  onChange={(ev) => onSort(ev.target.value)}
                />
                Price High to Low
              </label>
              <label>
                <input
                  type="radio"
                  name="sort"
                  checked={filterBy.sortBy === 'low-to-high'}
                  value="low-to-high"
                  onChange={(ev) => onSort(ev.target.value)}
                />
                Price Low to High
              </label>
            </div>
          )}
        </div>

        {/* <label className='filter-label sort-label' htmlFor="sort-select"> 
          <select className='filter-select' id='sort-select' name='sortBy' onChange={handelListFilter}>
            <option value="new">Most Rated Gigs</option>
            <option value="high-to-low">Price High to Low</option>
            <option value="low-to-high">price Low to High</option>
          </select>
          <img style={{height: '20px',width: '20px'}} src="/icons/arrow-down.png" alt="" />
          </label>  */}
      </div>
    </section>
  )
}
