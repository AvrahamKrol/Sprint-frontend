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
    <section>
      <h1>Mange Orders</h1>
      <ul className="orders-list">
        <li style={{ backgroundColor: '#efeff0' }} className="order">
          <p>Clint Name</p>
          <p>Status</p>
          <p>Service</p>
          <p>Price</p>
        </li>
        {orders.filter(order => order.seller.id === loggedInUser._id).map((order) => {
          return (
            <li key={order._id} className="order">
              <div className="flex">
                <img src={order.gig.imgUrl} alt="" />
                <p>{order.buyer.fullName}</p>
              </div>
              <p
                style={{
                  backgroundColor: statusColor(order.status),
                  width: 'fit-content',
                  padding: '5px',
                }}
              >
                {order.status}
              </p>
              <p>{order.gig.name}</p>
              <p>{order.gig.price}</p>
              <div className="flex">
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
