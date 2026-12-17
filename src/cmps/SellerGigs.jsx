import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { NavLink } from 'react-router-dom'

import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service'

import { addGig, loadGigs } from '../store/actions/gig.actions'

export function SellerGigs() {
  const gigs = useSelector((storeState) => storeState.gigModule.gigs)
  const loggedInUser = useSelector((storeState) => storeState.userModule.user)
  const [gigFilter, setGigFilter] = useState('active')

  useEffect(() => {
    loadGigs({ txt: '', tag: '', minPrice: 0 })
  }, [])

  async function onAddGig() {
    const gig = { price: 0, owner: {} }
    try {
      const savedGig = await addGig(gig)
      showSuccessMsg(`Gig added (id: ${savedGig._id})`)
    } catch (err) {
      const errorMsg = err.response?.data?.err || 'Cannot add gig'
      showErrorMsg(errorMsg)
    }
  }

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
          {/* <button
            className={gigFilter === 'pending' ? 'black-color' : ''}
            onClick={() => setGigFilter('pending')}
          >
            PENDING APPROVAL
          </button> */}
          {/* <button
            className={gigFilter === 'modification' ? 'black-color' : ''}
            onClick={() => setGigFilter('modification')}
          >
            REQUIRES MODIFICATION
          </button> */}
          {/* <button
            className={gigFilter === 'draft' ? 'black-color' : ''}
            onClick={() => setGigFilter('draft')}
          >
            DRAFT
          </button> */}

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
        {gigs
          .filter((gig) => gig.owner?._id === loggedInUser?._id)
          .map((gig) => {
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
                  <div style={{position:'relative'}}>
                    <button className="seller-delete-button">
                      <img src="icons/arrow-down.png" with={20} height={20}/>
                    </button>
                    <div className='seller-gig-option'>
                      <button>Preview</button>
                      <button>Pause</button>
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
