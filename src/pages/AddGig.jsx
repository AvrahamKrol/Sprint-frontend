import { useState } from "react"

import { ImgUploader } from "../cmps/ImgUploader"

export function AddGig(){

    const [ gigDetails,setGigDetails ] = useState({})

    console.log('G_D',gigDetails)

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

    return <section>
    <h1>Add Gig</h1>
    <form action="">
        <p>Title</p>
        <textarea name="title" id="" onChange={handleChange}></textarea>

        <p>Description</p>
        <textarea name="descriptuon" id="" onChange={handleChange}></textarea>

        

        <div style={{marginBlock:'2em'}}>
        <ImgUploader handleImgChange={handleImgChange} />
        </div>

        <p>Price</p>
        <input type="number" name="price" id="" onChange={handleChange}/>
 
    </form>
    </section>
}