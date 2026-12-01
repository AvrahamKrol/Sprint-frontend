import { useState } from "react"

import { ImgUploader } from "../cmps/ImgUploader"

export function AddGig(){

    const [ gigDetails,setGigDetails ] = useState({})

    function handleChange(ev) {
    const { name, value } = ev.target
    setGigDetails((prev) => ({ ...prev, [name]: value }))
  }

    return <section>
    <h1>Add Gig</h1>
    <form action="">
        <p>Title</p>
        <textarea name="" id=""></textarea>

        <p>Description</p>
        <textarea name="" id=""></textarea>
        
        <div style={{marginBlock:'2em'}}>
        <ImgUploader />
        </div>

        <p>Price</p>
        <input type="text" name="" id="" />
 
    </form>
    </section>
}