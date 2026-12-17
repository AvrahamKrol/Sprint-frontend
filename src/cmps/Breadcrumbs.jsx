import { NavLink, useNavigate } from 'react-router-dom'
import { setFilterBy } from '../store/actions/gig.actions'
import { useSelector } from 'react-redux'
import { Fragment } from 'react'

export function Breadcrumbs({ tags = [] }) {
  const filterBy = useSelector((storeState) => storeState.gigModule.filterBy)
  const navigate = useNavigate()

  function setCategory(category) {
    setFilterBy({ ...filterBy, tag: category })
    navigate('/gig')
  }

  return (
    <nav className="breadcrumbs">
      <NavLink to="/" className="home-link">
        <img src="/icons/house-icon.svg" alt="Home" />
      </NavLink>

      {tags?.map((tag) => {
        return (
          <Fragment key={tag}>
            <span className="separator">/</span>

            <span onClick={() => setCategory(tag)} className="current-page">
              {tag}
            </span>
          </Fragment>
        )
      })}
    </nav>
  )
}
