import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useLocation, useNavigate } from 'react-router'
import { useSelector } from 'react-redux'
import { logout } from '../store/actions/user.actions'
import { setFilterBy } from '../store/actions/gig.actions'
import { showErrorMsg, showSuccessMsg } from '../services/event-bus.service'
import { useHeroVisible } from '../customHooks/useHeroVisible.js'
import { GigFilter } from './GigFilter'
import { AuthModal } from './AuthModal'

export function AppHeader() {
  const user = useSelector((storeState) => storeState.userModule.user)
  const filterBy = useSelector((storeState) => storeState.gigModule.filterBy)
  const [modalMode, setModalMode] = useState(null) // null | 'login' | 'signup'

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

  return (
    <header className={`app-header full ${isHome ? 'sticky' : ''}`}>
      <NavLink to="/" className="logo">
        <img className="logo logo-img" src="/img/logo.png" alt="logo image" />
      </NavLink>

      {showHeaderSearch && page !== '/seller' && (
        <GigFilter filterBy={filterBy} setFilterBy={onSetFilterBy} />
      )}

      {user && page === '/seller' && (
        <>
          <div>
            <button>Orders</button>
            <button>Gigs</button>
          </div>
          <button className="become-a-seller" onClick={onClientBtn}>
            Switch to Buying
          </button>
        </>
      )}

      {user && page === '/gig' && (
        <button className="become-a-seller" onClick={onSellerBtn}>
          Become a Seller
        </button>
      )}

      {!user && (
        <div className="auth-actions">
          <button className="signin-link" onClick={() => setModalMode('login')}>
            Sign in
          </button>
          <button className="join-link" onClick={() => setModalMode('signup')}>
            Join
          </button>
        </div>
      )}

      <AuthModal mode={modalMode} onClose={() => setModalMode(null)} />
    </header>
  )
}
