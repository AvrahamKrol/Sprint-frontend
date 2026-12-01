import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { useLocation, useNavigate } from 'react-router'
import { useSelector } from 'react-redux'

import { showErrorMsg, showSuccessMsg } from '../services/event-bus.service'

import { setFilterBy } from '../store/actions/gig.actions'
import { logout } from '../store/actions/user.actions'
import { setSellerCategory } from '../store/actions/menu.action'



import logo from '../../public/img/logo.png'
import { GigFilter } from './GigFilter'

export function AppHeader() {
  const user = useSelector((storeState) => storeState.userModule.user)
  const filterBy = useSelector((storeState) => storeState.gigModule.filterBy)
  
  const navigate = useNavigate()
  const { pathname } = useLocation()
  
  const isHome = pathname === '/'
  
  const [page,setPage] = useState(pathname)
  const [isHeroSearchVisible, setIsHeroSearchVisible] = useState(true)
  
  

  // console.log('C',sellerCategory)

  useEffect(() => {
    if (!isHome) {
      setIsHeroSearchVisible(false)
      return
    }

    const heroSearch = document.querySelector('.hero')

    if (!heroSearch) {
      setIsHeroSearchVisible(false)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsHeroSearchVisible(entry.isIntersecting)
      },
      { threshold: 0, rootMargin: '-80px 0px 0px 0px' },
    )
    observer.observe(heroSearch)
    return () => observer.disconnect()
  }, [isHome])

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
      showSuccessMsg(`Bye now`)
    } catch (err) {
      showErrorMsg('Cannot logout')
    }
  }

  function onSellerBtn(){
      setPage('/seller')
      navigate('/seller')
  }

   function onClientBtn(){
      setPage('/gig')
      navigate('/gig')
  }

  function onCategory(category){
    setSellerCategory(category)
    navigate('/seller')
  }

  return (
    <header className={`app-header full ${isHome ? 'sticky' : ''}`}>
      {(page!=='/seller' && page!=='/addGig') && <NavLink to="/" className="logo">
        <img className="logo logo-img" src={logo} alt="logo image" />
      </NavLink>}
      {showHeaderSearch && page!=='/seller' && page!=='/addGig' && (
        <GigFilter filterBy={filterBy} setFilterBy={onSetFilterBy} />
      )}

      {user && (page==='/seller' || page==='/addGig') &&
           <div className='flex'>
            <NavLink to="/" className="logo">
            <img className="logo logo-img" src={logo} alt="logo image" />
            </NavLink>
            <button className='become-a-seller' onClick={()=>onCategory('orders')}>Orders</button>
            <button className='become-a-seller' onClick={()=>onCategory('gigs')}>Gigs</button>
           </div>
      }{
}
      {user &&
      (page === '/seller' || page=== '/addGig') &&
      <button className='become-a-seller' onClick={onClientBtn}>Switch to Buying</button> 
      }

      {user &&
      (page !== '/seller' && page !== '/addGig') &&
      <button className='become-a-seller' onClick={onSellerBtn}>Become a Seller</button> 
      }
      
      


      {!user && (
        <div className="auth-actions">
          <NavLink to="auth/login" className="signin-link">
            <button className="signin-link">Sign in</button>
          </NavLink>
          <NavLink to="auth/login">
            <button className="join-link">Join</button>
          </NavLink>
        </div>
      )}
    </header>
  )
}
