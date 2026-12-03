import { useState } from "react"

import { ImgUploader } from "../cmps/ImgUploader"

import { addGig } from "../store/actions/gig.actions"

import { gigService } from "../services/gig"
import { showSuccessMsg,showErrorMsg } from "../services/event-bus.service"

export function AddGig(){

    const [ gigDetails,setGigDetails ] = useState(gigService.getGigDetails)

    function handleChange(ev) {
    var { type, name, value } = ev.target
    
    switch(type){
        case 'number':
            value = +value
        case 'file':
            const {} = ev.target
    }

    setGigDetails((prev) => ({ ...prev, [name]: value }))
    }

  
    function handleImgChange(imgUrl){
        setGigDetails((prev) => ({ ...prev, imgUrl }))
    }

    async function onAddGig(ev){
        ev.preventDefault()
         try {
              await addGig(gigDetails)
              showSuccessMsg('Gig removed')
            } catch (err) {
              showErrorMsg('Cannot remove gig')
            }
    }

    return <section className="add-gig-container">
    
    <form className="add-gig-form" onSubmit={onAddGig}>
        <h1>Add Gig</h1>
        <div className="add-gig-form-details">

        <div>
        <p>Title</p>
        <textarea name="title" id="" onChange={handleChange}></textarea>
        </div>
        <div>
        <p>Description</p>
        <textarea name="description" id="" onChange={handleChange}></textarea>
        </div>
        <div style={{marginBlock:'2em'}}>
        <ImgUploader handleImgChange={handleImgChange} />
        </div>
        <div className="add-gig-price">
        <p>Price</p>
        <input type="number" name="price" id="" onChange={handleChange}/>
        </div>

        </div>

        <button style={{marginInline:0}}>Create Gig</button>
 
    </form>
    </section>
}