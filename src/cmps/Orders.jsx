import { useState,useEffect } from "react"

import { orderService } from "../services/order/order.service.local"

export function Orders(){

    const [ orders,setOrders ] = useState()
    
    useEffect(()=>{
     loadOrders()
    })

    async function loadOrders(){
        const qOrders=await orderService.query()
        
        setOrders(qOrders)
    }

    if(!orders) return <p>No orders to show</p>
    return <section>
    <h1>Mange Orders</h1>
    <ul className="orders-list">
        <li style={{backgroundColor:'#efeff0'}} className="order">
        <div></div>
        <p>Clint Name</p>
        <p>Status</p>
        <p>Service</p>
        <p>Price</p>
        </li>
    {orders.map(order=>{
        return <li key={order._id} className="order">
            <img src={order.gig.imgUrl} alt="" />
            <p>{order.buyer}</p>
            <p>{order.status}</p>
            <p>{order.gig.name}</p>
            <p>{order.gig.price}</p>
        </li>
    })}
    </ul>
    </section>
}