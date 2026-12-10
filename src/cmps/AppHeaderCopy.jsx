import { useState, useEffect, useRef } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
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
  const [isMenuOpen, setIsMenuOpen] = useState(false)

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
      setIsMenuOpen(false)
      navigate('/')
    } catch (err) {
      showErrorMsg('Cannot logout')
    }
  }

  function onSwitchMode() {
    setIsMenuOpen(false)

    if (isSellerArea) {
      navigate('/orders')
    } else {
      navigate('/seller')
    }
  }

  function onOrdersClick() {
    if (isSellerArea) {
      setSellerCategory('orders')
      navigate('/seller')
    } else {
      navigate('/orders')
    }
  }

  return (
    <header
      className={`app-header full ${isHome ? 'sticky' : 'border-bottom'}`}
    >
      <div className="header-content">
        <NavLink
          to={user ? '/gig' : '/'}
          onClick={() => setFilterBy(gigService.setEmptyFilterBy())}
        >
          <img src="/img/logo.png" className="logo-img" alt="Gigerr logo" />
        </NavLink>
        {showHeaderSearch && !isSellerArea && (
          <GigFilter filterBy={filterBy} setFilterBy={onSetFilterBy} />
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
            <>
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
                    <button onClick={onSwitchMode}>
                      {isSellerArea ? 'Switch to Buying' : 'Switch to Selling'}
                    </button>

                    <div className="dropdown-divider" />

                    <button onClick={onLogout}>Logout</button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
        <AuthModal mode={modalMode} onClose={() => setModalMode(null)} />
      </div>
    </header>
  )
}
