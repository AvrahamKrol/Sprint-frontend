import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'


import {
  loadGigs,
  setFilterBy,
  updateGig,
  removeGig,
  // addGigMsg,
} from '../store/actions/gig.actions'

import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service'

import { GigList } from '../cmps/GigList'
//import { GigFilter } from '../cmps/GigFilter'
import { Categories } from '../cmps/Categories'
import { UserPreviewGigs } from '../cmps/UserPreviewGigs'

export function GigIndex() {
  const gigs = useSelector((storeState) => storeState.gigModule.gigs)
  const filterBy = useSelector((storeState) => storeState.gigModule.filterBy)
  const loggedInUser = useSelector((storeState) => storeState.userModule.user)
  
  const popularGigs = gigs.filter((gig) => gig.likedByUsers?.length > 0)
  const topRatedGigs = gigs.filter((gig) => gig.owner?.level === 'top rated')

  const [params, setParams] = useSearchParams()
  
  //console.log('U',loggedInUser)

  useEffect(() => {
    const { txt, tag, minPrice } = pullParams()
    if (txt || tag || minPrice) {
      setFilterBy({ txt, tag, minPrice })
    }
  }, [])

  useEffect(() => {
    
    const updateParams = cleanParams(filterBy)
    setParams(updateParams)
    loadGigs(filterBy)

  }, [filterBy])

  function pullParams() {
    const txt = params.get('txt') || ''
    const tag = params.get('tag') || ''
    const minPrice = +params.get('minPrice') || 0

    return { txt, tag, minPrice }
  }

  function cleanParams(filterBy) {
    const newParams = {}
    if (filterBy.txt) newParams.txt = filterBy.txt
    if (filterBy.tag) newParams.tag = filterBy.tag
    if (filterBy.minPrice) newParams.minPrice = filterBy.minPrice

    return newParams
  }

  async function onRemoveGig(gigId) {
    try {
      await removeGig(gigId)
      showSuccessMsg('Gig removed')
    } catch (err) {
      showErrorMsg('Cannot remove gig')
    }
  }

  async function onUpdateGig(gig) {
        const price = +prompt('New price?', gig.price) || 0
        if (price === 0 || price === gig.price) return
    
        const fullName = prompt('New name?', gig.owner.fullName)
        const owner = { ...gig.owner, fullName }
        const gigToSave = { ...gig, price, owner }
    try {
      await updateGig(gigToSave)
      showSuccessMsg(`Gig updated`)
    } catch (err) {
      showErrorMsg('Cannot update gig')
    }
  }

  if (!gigs || !popularGigs || !topRatedGigs) return <p>Loading...</p>
  return (
    <section className="gig-index full">

      <Categories filterBy={filterBy} />

      {/* <GigFilter filterBy={filterBy} setFilterBy={setFilterBy} /> */}

      {loggedInUser && !filterBy.tag && <UserPreviewGigs
        gigs={gigs}
        filterBy={filterBy}
        onRemoveGig={onRemoveGig}
        onUpdateGig={onUpdateGig}
        popularGigs={popularGigs}
        loggedInUser={loggedInUser}
        topRatedGigs={topRatedGigs}
      />}
      
      {(!loggedInUser || filterBy.tag) && <GigList
        gigs={gigs}
        filterBy={filterBy}
        onRemoveGig={onRemoveGig}
        onUpdateGig={onUpdateGig}
      />}
    </section>
  )
}
