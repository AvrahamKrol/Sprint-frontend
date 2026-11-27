import { useState, useEffect } from "react"
import { setFilterBy } from "../store/actions/gig.actions"

import { sortGigTags } from "../services/gig/gig.service.local"


export function Categories({filterBy}){
    
    const [ tags,setTags ] = useState(null)
    
    function laodTags(category){
       setTags(sortGigTags[category])
    }

    function handelTagFilter(chosenTag){
        console.log('chosenTag',chosenTag)
       setFilterBy(({...filterBy,tag:chosenTag}))
    }


    return <section className="categories-container">
    <div className='categories'>
        <button onClick={()=>laodTags('designAndCreative')}>Design And Creative</button>
        <button onClick={()=>laodTags('webDevelopment')}>Web Development</button>
        <button onClick={()=>laodTags('videoAndAudio')}>Video And Audio</button>
        <button onClick={()=>laodTags('writingAndTranslation')}>Writing And Translation</button>
        <button onClick={()=>laodTags('digitalMarketing')}>Digital Marketing</button>
        {tags && <ul className="tags" onClick={()=>setTags(null)}>
    {tags.map(tag =><li key={tag} onClick={()=>handelTagFilter(tag)}>{tag}</li>)}
    </ul> } 
    </div>
    
    </section>
}