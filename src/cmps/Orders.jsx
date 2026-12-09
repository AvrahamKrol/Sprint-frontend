import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'

import { orderService } from '../services/order/order.service.local'

export function Orders() {
  const [orders, setOrders] = useState()
 const loggedInUser = useSelector((storeState) => storeState.userModule.user) 

  useEffect(() => {
    loadOrders()
  })

  async function loadOrders() {
    const qOrders = await orderService.query()

    setOrders(qOrders)
  }

  async function updateStatus(order, status) {
    const orderToUpdate = await orderService.getById(order._id)
    orderToUpdate.status = status
    console.log('O_U', orderToUpdate)
    orderService.update(orderToUpdate)
  }

  function statusColor(status) {
    switch (status) {
      case 'reject':
        status = 'red'
        break

      case 'aprouve':
        status = '#25cd25'
        break

      case 'Pending':
        status = 'orange'
        break
    }

    return status
  }

  if (!orders) return <p>No orders to show</p>
  return (
    <section className='order-container'>
      <h1 className="order-title">Manage Orders</h1>

      <div className="order-btns">
        <button>Priority</button>
        <button>Active</button>
        <button>Incomplate</button>
        <button>Late</button>
        <button>Delivered</button>
        <button>Complated</button>
        <button>Canceled</button>
        <button>Stared</button>
      </div>

      <ul className="orders-list">
        <li style={{ backgroundColor: 'var(--clr-seller-background)' }} className="order">
          <p>CLINT NAME</p>
          <p>STATUS</p>
          <p>DUE DATE</p>
          <p>SERVICE</p>
          <p>PRICE</p>
        </li>
        {orders.filter(order => order.seller.id === loggedInUser._id).map((order) => {
          return (
            <li key={order._id} className="order">
              <div className="clint-name-div">
                <img src="https://res.cloudinary.com/z6rg2bwn/image/upload/v1794993705/be04c8e5-2fee-4bfb-ad1a-8c2a969a1ffc.webp" alt="" />
                <p>{order.buyer.fullName}</p>
              </div>
              <p style={{backgroundColor: statusColor(order.status)}} className='order-status'>
                {order.status}
              </p>
              <p>01.01.26</p>
              <p>{order.gig.name}</p>
              <p>{order.gig.price}</p>
              <div className="order-list-btns-div">
                <button
                  style={{ backgroundColor: '#25cd25' }}
                  onClick={() => updateStatus(order, 'aprouve')}
                >
                  Aprouve
                </button>
                <button
                  style={{ backgroundColor: 'red' }}
                  onClick={() => updateStatus(order, 'reject')}
                >
                  Reject
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
