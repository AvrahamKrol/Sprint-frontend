import { useSelector } from 'react-redux'
import { useLocation, useNavigate } from 'react-router'

import { GigFilter } from '../cmps/GigFilter'
import { TalentSection } from '../cmps/Talents'
import { setFilterBy } from '../store/actions/gig.actions'

import meta from '../../public/icons/meta-trusted.svg'
import google from '../../public/icons/google-trusted.svg'
import netflix from '../../public/icons/netflix-trusted.svg'
import pg from '../../public/icons/p&g-trusted.svg'
import paypal from '../../public/icons/paypal-trusted.svg'
import payoneer from '../../public/icons/payoneer-trusted.svg'
import { useEffect, useRef } from 'react'

import { gigTags } from '../services/gig/gig.service.local'
import { CategoryShowcase } from '../cmps/CategoryShowcase'
import { HirePeople } from '../cmps/HirePeople'

export function HomePage() {
  const trustedBy = [
    { name: 'meta', src: meta },
    { name: 'google', src: google },
    { name: 'netflix', src: netflix },
    { name: 'pg', src: pg },
    { name: 'paypal', src: paypal },
    { name: 'payoneer', src: payoneer },
  ]

  const filterBy = useSelector((storeState) => storeState.gigModule.filterBy)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const timerRef = useRef()

  function setCategory(category) {
    setFilterBy({ ...filterBy, tag: category })
    navigate('/gig')
  }

  function onSetFilterBy(filter) {
    clearTimeout(timerRef.current)
    if (filter.txt === filterBy.txt) return

    setFilterBy(filter)
    timerRef.current = setTimeout(() => {
      if (pathname !== '/gig') navigate('/gig')
    }, 500)
  }

  useEffect(() => {
    return () => clearTimeout(timerRef.current)
  }, [])

  return (
    <>
      <section className="hero full">
        <div className="hero-search-bar">
          <h1>Hire talent obsessed with getting it right</h1>
          <div className="search-bar-container">
            <GigFilter
              cmpStl="hero"
              filterBy={filterBy}
              setFilterBy={onSetFilterBy}
            />
          </div>
          <div className="trusted-by">
            <span>Trusted by:</span>
            <ul>
              {trustedBy.map((company) => (
                <li key={company.name}>
                  <img src={company.src} alt={company.name} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <TalentSection />
      <section className="home-category-container">
        {gigTags.map((tag) => (
          <a
            to="/gig"
            key={tag}
            onClick={() => setCategory(tag)}
            className="home-category"
          >
            {tag}
          </a>
        ))}
      </section>
      {/* <CategoryShowcase /> */}
      <HirePeople />
    </>
  )
}
