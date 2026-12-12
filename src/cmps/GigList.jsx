import {useEffect, useRef} from 'react'
import { setFilterBy } from '../store/actions/gig.actions'


import { GigPreview } from './GigPreview'


export function GigList({ gigs, onRemoveGig, onUpdateGig, filterBy }) {


   function handelListFilter({target}){
      const { name, value } = target
      
      setFilterBy(({...filterBy,[name]:value}))
   }

   function shouldShowActionBtns(gig) {
    // const user = userService.getLoggedinUser()

    // if (!user) return false
    // if (user.isAdmin) return true
    // return gig.owner?._id === user._id
    return true

  }

  return (
    <section style={{padding:'2rem'}}>
    
     <div>
      <h1>{filterBy.tag}</h1> 
      
      <div className='filter-container'>

      <label className='filter-label' htmlFor="select-budget"> 

      <select defaultValue = "" className='filter-select' name='budget'
      id='select-budget' onChange={handelListFilter}>

        <option value = "" disabled hidden>Budget</option>
        <option value="value">Value</option>
        <option value="mid-range">Mid-range</option>
        <option value="high-end">High-end</option>
        <option value="custom">Custom</option>
        <option value="">All Price</option>

      </select>

      <img style={{height: '20px',width: '20px'}} src="/icons/arrow-down.png" alt="" />

      </label> 
      
      <label  className='filter-label' htmlFor="select-delivery"> 

      <select defaultValue = "" className='filter-select' name='deliveryTime'
      id='select-delivery'  onChange={handelListFilter}>
        <option value = "" disabled hidden>Delivery Time</option>
        <option value="expres">Express 24H</option>
        <option value="3 days">up to 3 days</option>
        <option value="7 days">up to 7 days</option>
        <option value="more 7 days">Any Time</option>
      </select>

      <img style={{height: '20px',width: '20px'}} src="/icons/arrow-down.png" />
      
      </label> 
      </div>
      
      <div className='sort-container'>
        <span>Sort by:</span>

      <label className='filter-label sort-label' htmlFor="sort-select"> 
      <select className='filter-select' id='sort-select' name='sortBy' onChange={handelListFilter}>
        <option value="new">Most Rated Gigs</option>
        <option value="high-to-low">Price High to Low</option>
        <option value="low-to-high">price Low to High</option>
      </select>
      <img style={{height: '20px',width: '20px'}} src="/icons/arrow-down.png" alt="" />
      </label> 

          
      </div>
      
      <ul className="gig-list">
        {gigs.map((gig) => (
          <li key={gig._id}>
            <GigPreview gig={gig} onUpdateGig={onUpdateGig} 
            onRemoveGig={onRemoveGig} shouldShowActionBtns={shouldShowActionBtns} />
          </li>
        ))}
      </ul></div>
      
    </section>
  )
}
