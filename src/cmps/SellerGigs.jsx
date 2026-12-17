import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { NavLink } from 'react-router-dom'

import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service'

import { loadGigs, updateGig } from '../store/actions/gig.actions'

export function SellerGigs() {
  const gigs = useSelector((storeState) => storeState.gigModule.gigs)
  const loggedInUser = useSelector((storeState) => storeState.userModule.user)
  const [gigFilter, setGigFilter] = useState('active')
  const [filteredGigs, setFilteredGigs] = useState()
  const [lastBtnOpen, setLastBtnOpen] = useState(false)

  useEffect(() => {
    loadGigs({ txt: '', tag: '', minPrice: 0 })
    getFilteredGigs()
  }, [])

  useEffect(() => {
    getFilteredGigs()
  }, [gigFilter, gigs])

  function getFilteredGigs() {
    var gigToSet

    gigFilter === 'active'
      ? (gigToSet = gigs.filter(
          (gig) =>
            gig.owner?._id === loggedInUser?._id && gig.status === 'active',
        ))
      : (gigToSet = gigs.filter(
          (gig) =>
            gig.owner?._id === loggedInUser?._id && gig.status === 'paused',
        ))

    setFilteredGigs(gigToSet)
  }

  function updateGigStatus(gig) {
    if (gig.status === 'active') updateGig({ ...gig, status: 'paused' })
    if (gig.status === 'paused') updateGig({ ...gig, status: 'active' })
  }

  if (!gigs || !filteredGigs) return
  return (
    <section className="seller-gigs-container">
      <h1 className="seller-title">Gigs</h1>

      <div className="seller-btns">
        <div className="seller-btns-left">
          <button
            className={gigFilter === 'active' ? 'black-color' : ''}
            onClick={() => setGigFilter('active')}
          >
            ACTIVE
          </button>
          <button
            className={gigFilter === 'paused' ? 'black-color' : ''}
            onClick={() => setGigFilter('paused')}
          >
            PAUSED
          </button>
        </div>

        <NavLink to={'/addGig'}>
          <button className="add-button">CREATE A NEW GIG</button>
        </NavLink>
      </div>

      <ul className="seller-list">
        <li className="seller-list-title">
          {gigFilter.toUpperCase() + ' '}GIGS
        </li>
        <li className="seller-li">
          <p>GIG</p>
          <p>IMPRESSIONS</p>
          <p>CLICKS</p>
          <p>ORDERS</p>
          <p>CANCELLATIONS</p>
        </li>
        {filteredGigs.map((gig) => {
          return (
            <li key={gig._id} className="seller-li black-color">
              <div className="seller-div">
                <img className="seller-gig-img" src={gig.imgUrls[0]} alt="" />
                <p>{gig.title}</p>
              </div>
              <p>0</p>
              <p>0</p>
              <p>0</p>

              <div className="seller-list-last-cell">
                <p>0%</p>
                <div style={{ position: 'relative' }}>
                  <button
                    className="seller-delete-button"
                    onClick={() => setLastBtnOpen(!lastBtnOpen)}
                  >
                    <img src="icons/arrow-down.png" with={20} height={20} />
                  </button>

                  <div
                    style={!lastBtnOpen ? { display: 'none' } : {}}
                    className="seller-gig-option"
                  >
                    <a href={`http://localhost:5173/gig/${gig._id}`}>Preview</a>

                    <button onClick={() => updateGigStatus(gig)}>
                      {gig.status === 'active' ? 'Pause' : 'Active'}
                    </button>

                    <button>Delete</button>
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
