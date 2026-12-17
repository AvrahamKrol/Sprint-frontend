import { useState, useRef, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { useLocation, useNavigate } from 'react-router'
import { useSelector } from 'react-redux'

import { setFilterBy } from '../store/actions/gig.actions'
import { logout } from '../store/actions/user.actions'
import { setSellerCategory } from '../store/actions/menu.action'

import { showErrorMsg } from '../services/event-bus.service'
import { useHeroVisible } from '../customHooks/useHeroVisible.js'
import { GigFilter } from './GigFilter'
import { AuthModal } from './AuthModal'
import { gigService } from '../services/gig/gig.service.local.js'

export function AppHeader() {
  const user = useSelector((storeState) => storeState.userModule.user)
  const filterBy = useSelector((storeState) => storeState.gigModule.filterBy)
  const [modalMode, setModalMode] = useState(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  console.log(user?.imgUrl)

  const navigate = useNavigate()
  const { pathname } = useLocation()

  const menuRef = useRef(null)

  const isHome = pathname === '/'

  const isSellerArea = pathname.startsWith('/seller') || pathname === '/addGig'

  const isHeroSearchVisible = useHeroVisible(isHome)

  const showHeaderSearch = !isHome || !isHeroSearchVisible

  const userInitial = user?.fullName?.trim()?.charAt(0)?.toUpperCase() || '?'

  useEffect(() => {
    function handleClickOutside(ev) {
      if (menuRef.current && !menuRef.current.contains(ev.target)) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  function onSetFilterBy(filter) {
    if (filter.txt === filterBy.txt) return
    setFilterBy(filter)

    if (pathname !== '/gig') navigate('/gig')
  }

  async function onLogout() {
    try {
      await logout()
      navigate('/')
      setIsMenuOpen(false)
    } catch (err) {
      showErrorMsg('Cannot logout')
    }
  }

  function onSwitchMode() {
    setIsMenuOpen(false)

    if (isSellerArea) {
      navigate('/gig')
    } else {
      navigate('/seller')
    }
  }

  function onOrdersClick() {
    if (!isSellerArea) {
      setSellerCategory('orders')
      navigate('/orders')
    }
  }

  function onCategory(category) {
    setSellerCategory(category)
    navigate('/seller')
  }

  return (
    <header
      className={`app-header full ${
        isHome ? 'sticky' : 'border-bottom'
      } ${!isHome ? 'explore-header-page' : ''}`}
    >
      <div
        className={`header-content
          ${showHeaderSearch ? 'show-header-search' : ''}
          ${!isHome ? 'explore-header' : ''}
        `}
      >
        {!isSellerArea && (
          <>
            <div className="header-logo-wrapper">
              <img
                className="menu-icon"
                src="/icons/menu-icon.svg"
                alt="menu icon"
              />
            </div>
            <NavLink
              className="header-logo"
              to="/"
              onClick={() => setFilterBy(gigService.setEmptyFilterBy())}
            >
              <img className="logo-img" src="/img/logo.png" alt="logo image" />
            </NavLink>
          </>
        )}
        {showHeaderSearch && !isSellerArea && (
          <GigFilter filterBy={filterBy} setFilterBy={onSetFilterBy} />
        )}

        {user && isSellerArea && (
          <div className="flex">
            <button className="header-btn" onClick={() => onCategory('orders')}>
              Orders
            </button>
            <button className="header-btn" onClick={() => onCategory('gigs')}>
              Gigs
            </button>
          </div>
        )}

        <div className="header-right">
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
              {!isSellerArea && (
                <button className="orders-link" onClick={onOrdersClick}>
                  Orders
                </button>
              )}
              <div className="user-menu" ref={menuRef}>
                <button
                  className="user-avatar"
                  onClick={() => setIsMenuOpen((prev) => !prev)}
                >
                  {user.imgUrl ? (
                    <img src={user.imgUrl} alt="User avatar" />
                  ) : (
                    <span>{userInitial}</span>
                  )}
                </button>

                {isMenuOpen && (
                  <div className="user-dropdown">
                    <h4>{user?.fullName}</h4>
                    <p>{user?.username}</p>
                    <button className="orders-link" onClick={onOrdersClick}>
                      Orders
                    </button>
                    <button className="mode" onClick={onSwitchMode}>
                      {!isSellerArea ? 'Switch to Selling' : 'Switch to Buying'}
                    </button>

                    <div className="dropdown-divider" />

                    <button className="signout-container" onClick={onLogout}>
                      <span>
                        <img
                          src="/icons/signout-icon.svg"
                          alt="sign out icon"
                        />
                      </span>
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      <AuthModal mode={modalMode} onClose={() => setModalMode(null)} />
    </header>
  )
}
