import { GigPreview } from './GigPreview'


export function GigList({ gigs, onRemoveGig, onUpdateGig, filterBy }) {

   //console.log('F-popular',popularGigs)
  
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
      <label  className='filter-label' htmlFor="select-budget"> 
      <select className='filter-select' id='select-budget'>
        <option>Budget</option>
        <option>Value</option>
        <option>Mid-range</option>
        <option>Hige-end</option>
        <option>Custom</option>
      </select>
      <img style={{height: '20px',width: '20px'}} src="/icons/arrow-down.png" alt="" />
      </label> 
      
      <label  className='filter-label' htmlFor="select-delivery"> 
      <select className='filter-select' id='select-delivery'>
        <option>Delivery Time</option>
      </select>
      <img style={{height: '20px',width: '20px'}} src="/icons/arrow-down.png" alt="" />
      </label> 
      </div>
      
      <div className='sort-container'>
        <span>Sort by:</span>

      <label  className='filter-label sort-label' htmlFor="sort-select"> 
      <select className='filter-select' id='sort-select'>
        <option>Best Selling</option>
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
