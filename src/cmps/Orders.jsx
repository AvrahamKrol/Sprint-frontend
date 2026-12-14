import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'

import { loadOrders, updateOrder } from '../store/actions/order.actions'
import { getFutureDate } from '../services/util.service'

export function Orders() {
  const orders = useSelector((storeState) => storeState.orderModule.orders)
  const loggedInUser = useSelector((storeState) => storeState.userModule.user)
  const [orderFilter, setOrderFilter] = useState('active')

  console.log('L',loggedInUser)

  useEffect(() => {
    loadOrders()
  }, [])

  async function updateStatus(order, status) {
    try {
      const updatedOrder = {
        ...order,
        status,
      }

      await updateOrder(updatedOrder)
    } catch (err) {
      console.log('Cannot update order status', err)
    }
  }

  function statusColor(status) {
    switch (status) {
      case 'Rejected':
        return '#ff0a50'

      case 'Approved':
        return '#1DBF73'

      case 'Pending':
        return '#d96516'

      default:
        return 'transparent'
    }
  }

  if (!orders) return <p>No orders to show</p>

  return (
    <section className="order-container">
      <h1 className="seller-title">Manage Orders</h1>

      <div className="seller-btns">
        <div className="seller-btns-left">
          <button
            className={orderFilter === 'active' ? 'black-color' : ''}
            onClick={() => setOrderFilter('active')}
          >
            ACTIVE
          </button>
          <button
            className={orderFilter === 'late' ? 'black-color' : ''}
            onClick={() => setOrderFilter('late')}
          >
            LATE
          </button>
          <button
            className={orderFilter === 'complated' ? 'black-color' : ''}
            onClick={() => setOrderFilter('completed')}
          >
            COMPLATED
          </button>
          <button
            className={orderFilter === 'incomplated' ? 'black-color' : ''}
            onClick={() => setOrderFilter('incompleted')}
          >
            INCOMPLATED
          </button>
          <button
            className={orderFilter === 'deleted' ? 'black-color' : ''}
            onClick={() => setOrderFilter('deleted')}
          >
            CANCELED
          </button>
          <button
            className={orderFilter === 'stared' ? 'black-color' : ''}
            onClick={() => setOrderFilter('stared')}
          >
            STARED
          </button>
        </div>
      </div>

      <ul className="seller-list">
        <li className="seller-list-title">
          {orderFilter.toUpperCase() + ' '}ORDERS
        </li>
        <li className="seller-li order-li">
          <p>CLINT NAME</p>
          <p>GIG</p>
          <p>DUE DATE</p>
          <p>PRICE</p>
          <p>STATUS</p>
        </li>

        {orders
          .filter((order) => order.seller?.id === loggedInUser?._id)
          .map((order) => {
            return (
              <li key={order._id} className="order-li">
                <div className="clint-name-div">
                  <img
                    className="order-user-img"
                    src="https://res.cloudinary.com/z6rg2bwn/image/upload/v1794993705/be04c8e5-2fee-4bfb-ad1a-8c2a969a1ffc.webp"
                  />

                  <p>{order.buyer?.fullName}</p>
                </div>

                <p>{order.gig?.name}</p>
                <p>
                  {getFutureDate(order.createdAt, order.package?.deliveryTime)}
                </p>

                <p className="order-price">
                  <img
                    className="order-shekel"
                    src="icons/shekel-icon.png"
                    alt=""
                  />
                  {order.totalPrice}
                </p>

                <p
                  style={{ backgroundColor: statusColor(order?.status) }}
                  className="order-status"
                >
                  {order?.status}
                </p>

                <div className="order-list-btns-div">
                  {order.status === 'Pending' && (
                    <>
                      <button
                        className="approve-btn"
                        onClick={() => updateStatus(order, 'Approved')}
                      >
                        Approve
                      </button>

                      <button
                        className="reject-btn"
                        onClick={() => updateStatus(order, 'Rejected')}
                      >
                        Reject
                      </button>
                    </>
                  )}
                </div>
                {/* <div className="order-list-btns-div">
                 <button className="seller-delete-button">Delete</button> */}
                {/* <button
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
                  </button>  */}
                {/* </div> */}
              </li>
            )
          })}
      </ul>

      {/* {orders.filter(order => order.seller.id === loggedInUser._id).map((order) => {
          return (
            <li key={order._id} className="order">
              <div className="clint-name-div">
                <img src="https://res.cloudinary.com/z6rg2bwn/image/upload/v1794993705/be04c8e5-2fee-4bfb-ad1a-8c2a969a1ffc.webp" alt="" />
                <p>{order.buyer.fullName}</p>
              </div>
              <p style={{backgroundColor: statusColor(order.status)}} className='order-status'>
                {order.status}
              </p>
              <p>{getFutureDate(order.createdAt,order.package.deliveryTime)}</p>
              <p>{order.gig.name}</p>
              <p>{order.package.price}</p>
              <div className="order-list-btns-div">
                 <button className="seller-gigs-delete-button">Delete</button> */}
      {/* <button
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
                </button> */}
      {/* </div>
            </li>
          )
        })}
      </ul> */}
    </section>
  )
}
