import { useState, useEffect } from "react"
import { setFilterBy } from "../store/actions/gig.actions"

import { gigTags } from "../services/gig/gig.service.local"


export function Categories({filterBy}){
    
    //const [ tags,setTags ] = useState(null)
    
    // function laodTags(category){
    //    setTags(gigTags[category])
    // }

    function handelTagFilter(chosenTag){
        console.log('chosenTag',chosenTag)
       setFilterBy(({...filterBy,tag:chosenTag}))
    }


    return <section className="categories-container full">
    <div className='categories'>
    {gigTags.map(tag =><button key={tag} onClick={()=>handelTagFilter(tag)}>{tag}</button>)}
    </div>
    
    </section>
}