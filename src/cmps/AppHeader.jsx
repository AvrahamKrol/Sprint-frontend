import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { useLocation, useNavigate } from 'react-router'
import { useSelector } from 'react-redux'

import { setFilterBy } from '../store/actions/gig.actions'
import { logout } from '../store/actions/user.actions'
import { setSellerCategory } from '../store/actions/menu.action'

import { showErrorMsg, showSuccessMsg } from '../services/event-bus.service'
import { useHeroVisible } from '../customHooks/useHeroVisible.js'
import { GigFilter } from './GigFilter'
import { AuthModal } from './AuthModal'
import { gigService } from '../services/gig/gig.service.local.js'

export function AppHeader() {
  const user = useSelector((storeState) => storeState.userModule.user)
  const filterBy = useSelector((storeState) => storeState.gigModule.filterBy)
  const [modalMode, setModalMode] = useState(null)

  const navigate = useNavigate()
  const { pathname } = useLocation()

  const isHome = pathname === '/'

  const [page, setPage] = useState(pathname)
  const isHeroSearchVisible = useHeroVisible(isHome)

  const showHeaderSearch = !isHome || !isHeroSearchVisible

  function onSetFilterBy(filter) {
    if (filter.txt === filterBy.txt) return
    setFilterBy(filter)

    if (pathname !== '/gig') navigate('/gig')
  }

  async function onLogout() {
    try {
      await logout()
      navigate('/')
      showSuccessMsg('Bye now')
    } catch (err) {
      showErrorMsg('Cannot logout')
    }
  }

  function onSellerBtn() {
    setPage('/seller')
    navigate('/seller')
  }

  function onClientBtn() {
    setPage('/gig')
    navigate('/gig')
  }

  function onCategory(category) {
    setSellerCategory(category)
    navigate('/seller')
  }

  return (
    <header
      className={`app-header full ${isHome ? 'sticky' : 'border-bottom'}`}
    >
      <div className="header-content">
        {page !== '/seller' && page !== '/addGig' && (
          <NavLink
            to={user ? '/gig' : '/'}
            className="logo"
            onClick={() => setFilterBy(gigService.setEmptyFilterBy())}
          >
            <img
              className="logo logo-img"
              src="/img/logo.png"
              alt="logo image"
            />
          </NavLink>
        )}
        {showHeaderSearch && page !== '/seller' && page !== '/addGig' && (
          <GigFilter filterBy={filterBy} setFilterBy={onSetFilterBy} />
        )}

        {user && (page === '/seller' || page === '/addGig') && (
          <div className="flex">
            <NavLink to="/" className="logo">
              <img
                className="logo logo-img"
                src="/img/logo.png"
                alt="logo image"
              />
            </NavLink>
            <button className="header-btn" onClick={() => onCategory('orders')}>
              Orders
            </button>
            <button className="header-btn" onClick={() => onCategory('gigs')}>
              Gigs
            </button>
          </div>
        )}

        <div className="header-right">
          {user && (page === '/seller' || page === '/addGig') && (
            <button className="header-btn" onClick={onClientBtn}>
              Switch to Buying
            </button>
          )}

          {user && page !== '/seller' && page !== '/addGig' && (
            <button className="header-btn" onClick={onSellerBtn}>
              Become a Seller
            </button>
          )}

          {!user && (
            <div className="auth-actions">
              <button
                className="signin-link"
                onClick={() => setModalMode('login')}
              >
                Sign in
              </button>
              <button
                className="join-link"
                onClick={() => setModalMode('signup')}
              >
                Join
              </button>
            </div>
          )}

          {user && (
            <div className="auth-actions">
              <button className="signin-link" onClick={onLogout}>
                Logout
              </button>
            </div>
          )}
        </div>

        <AuthModal mode={modalMode} onClose={() => setModalMode(null)} />
      </div>
    </header>
  )
}
