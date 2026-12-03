import { GigPreview } from "./GigPreview"

export function UserPreviewGigs({  popularGigs ,topRatedGigs, filterBy, loggedInUser }){
    
  //   function shouldShowActionBtns(gig) {
  //   // const user = userService.getLoggedinUser()

  //   // if (!user) return false
  //   // if (user.isAdmin) return true
  //   // return gig.owner?._id === user._id
  //   return true

  // }
    
    return  <section style={{padding:'50px'}}>
      <h1 style={{marginBlock:'2em'}}>Welcome back {loggedInUser.fullName}</h1>
        <div>
      <h2>Most Popoular Gigs</h2>
      
      <ul className="gig-list">
        {popularGigs.map((gig) => (
          <li key={gig._id}>
            <GigPreview gig={gig} />
          </li>
        ))}
      </ul> 
      </div>

      <div>
        <h2>Top Rated Gigs</h2>

      <ul className="gig-list">
        {topRatedGigs.map((gig) => (
          <li key={gig._id}>
            <GigPreview gig={gig} />
          </li>
        ))}
      </ul>
      </div>

      </section>
}