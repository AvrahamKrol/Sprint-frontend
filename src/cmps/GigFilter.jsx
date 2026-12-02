import { useState, useEffect, useRef } from 'react'
import { SearchSuggestions } from './SearchSuggestions'
import { debounce } from '../services/util.service'

import searchIcon from '../../public/icons/search-icon.svg'

export function GigFilter({ cmpStl = 'header', filterBy, setFilterBy }) {
  const [filterToEdit, setFilterToEdit] = useState(structuredClone(filterBy))
  const isHeader = cmpStl === 'header'

  const setFilterByRef = useRef(setFilterBy)
  setFilterByRef.current = setFilterBy

  const debouncedSetFilterBy = useRef(
    debounce((filter) => setFilterByRef.current(filter), 500),
  ).current

  useEffect(() => {
    debouncedSetFilterBy(filterToEdit)
  }, [filterToEdit, debouncedSetFilterBy])

  function handleChange(ev) {
    const { name, value } = ev.target
    setFilterToEdit((prev) => ({ ...prev, [name]: value }))
  }

  function onSelectSuggestion(suggestion) {
    setFilterToEdit((prev) => ({
      ...prev,
      txt: suggestion,
    }))

    setFilterBy({
      ...filterToEdit,
      txt: suggestion,
    })
  }

  function onSubmit(ev) {
    ev.preventDefault()
    setFilterBy(filterToEdit)
  }

  return (
    <section className="gig-filter">
      <form
        className={`${isHeader ? 'search-bar' : ''} search-bar--${cmpStl}`}
        onSubmit={onSubmit}
      >
        <input
          type="search"
          placeholder="What service are you looking for today?"
          name="txt"
          value={filterToEdit.txt || ''}
          onChange={handleChange}
        />
        <button type="submit">
          <img src={searchIcon} alt="search" />
        </button>
      </form>
      {cmpStl === 'hero' && <SearchSuggestions onSelect={onSelectSuggestion} />}
    </section>
  )
}
