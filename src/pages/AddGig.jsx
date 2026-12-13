import { useState } from "react"
import { useNavigate } from "react-router-dom"

import { ImgUploader } from "../cmps/ImgUploader"

import { addGig } from "../store/actions/gig.actions"

import { gigService } from "../services/gig"
import { showSuccessMsg,showErrorMsg } from "../services/event-bus.service"

import { gigTags } from "../services/gig/gig.service.local"

export function AddGig(){

    const [ gigDetails,setGigDetails ] = useState(gigService.getGigDetails)

    const navigate = useNavigate()

    function handleChange(ev) {
    var { type, name, value } = ev.target
    
    if(name==='category'){
        setGigDetails((prev) => ({ ...prev, tags:[value] }))
        return
    }

    switch(type){
        case 'number':
            value = +value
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
              showSuccessMsg('Gig added')
              //navigate('/seller')
            } catch (err) {
              showErrorMsg('Cannot add gig')
            }
    }

    return <section className="add-gig-container full">
    
    <form className="add-gig-form" onSubmit={onAddGig}>
        <h1>Add Gig</h1>
        <div className="add-gig-form-details">

        <div>
        <p>Title</p>
        <textarea name="title" id="" placeholder="I will..." onChange={handleChange}></textarea>
        </div>
        <div>
        <p>Description</p>
        <textarea name="description" id="" placeholder="Describe your gig..." onChange={handleChange}></textarea>
        </div>
        
        <div className="price-category-div">

        <div className="add-gig-price">
        <p>Price</p>
        <input type="number" name="price" placeholder="Price" onChange={handleChange}/>
        </div>

        <div className="add-gig-category">
        <select type="text" name="category" id="" onChange={handleChange}>
            <option value="">Category</option>
            {gigTags.map(tag => <option key={tag} value={tag}>{tag}</option>)}
        </select>
        </div>
        
        </div>

        <div>
        <ImgUploader handleImgChange={handleImgChange} />
        </div>

        </div>

        <button style={{marginInline:0}}>Create Gig</button>
 
    </form>
    </section>
}