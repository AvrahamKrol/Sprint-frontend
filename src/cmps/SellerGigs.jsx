import { useEffect } from "react"
import { useSelector } from "react-redux"
import { NavLink } from "react-router-dom"

import { showSuccessMsg,showErrorMsg } from "../services/event-bus.service"

import { addGig,loadGigs } from "../store/actions/gig.actions"

export function SellerGigs(){

    const gigs = useSelector((storeState) => storeState.gigModule.gigs)
    const loggedInUser = useSelector((storeState) => storeState.userModule.user)

    useEffect(() => { 
        loadGigs({ txt: '', tag: '', minPrice: 0 })
      }, [])
    
    async function onAddGig() {
        const gig = { price: 0, owner: {} }
        try {
          const savedGig = await addGig(gig)
          showSuccessMsg(`Gig added (id: ${savedGig._id})`)
        } catch (err) {
          showErrorMsg('Cannot add gig')
        }
    }

    return <section>

    <NavLink to={'/addGig'}>

    <button className='add-button'>
        Add a Gig
    </button>

    </NavLink>

    

    <h1>Gigs</h1>
    <ul className="seller-gigs-list">
        <li style={{backgroundColor:'#efeff0'}} className="seller-gig">
        <p>Gig</p>
        <p>Impressins</p>
        <p>Clicks</p>
        <p>Orders</p>
        <p>Cancellations</p>
        </li>
    {gigs.filter(gig=>gig.owner._id=== loggedInUser._id).map(gig=>{
        return <li key={gig._id} className="seller-gig">
            <div className="seller-gig-div"><img src={gig.imgUrls[0]} alt="" /><p>{gig.title}</p></div>
            <p>0</p>
            <p>0</p>
            <p>0</p>
            <p>0%</p>
        </li>
    })}
    </ul>
    </section>
}