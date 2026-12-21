import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'

import { loadOrders, updateOrder } from '../store/actions/order.actions'
import { getFutureDate } from '../services/util.service'

const FILTERS = ['active', 'late', 'delivered', 'completed', 'canceled']

const DEFAULT_BUYER_IMG =
  'https://res.cloudinary.com/z6rg2bwn/image/upload/v1794993705/be04c8e5-2fee-4bfb-ad1a-8c2a969a1ffc.webp'

// Buttons shown for each order status
const ACTIONS = {
  Pending: [
    { label: 'Approve', nextStatus: 'Approved', className: 'btn-primary' },
    { label: 'Reject', nextStatus: 'Rejected', className: 'btn-danger' },
  ],
  Approved: [
    { label: 'Delivered', nextStatus: 'Delivered', className: 'btn-primary' },
  ],
  Delivered: [
    { label: 'Completed', nextStatus: 'Completed', className: 'btn-primary' },
  ],
}

function getDueDate(order) {
  const dueDate = new Date(order.createdAt)
  dueDate.setDate(dueDate.getDate() + Number(order.package?.deliveryTime || 0))
  return dueDate
}

function matchesFilter(order, filter) {
  const isOpen = ['Pending', 'Approved'].includes(order.status)

  switch (filter) {
    case 'active':
      return isOpen
    case 'late':
      return isOpen && getDueDate(order) < new Date()
    case 'delivered':
      return order.status === 'Delivered'
    case 'completed':
      return order.status === 'Completed'
    case 'canceled':
      return order.status === 'Rejected'
    default:
      return false
  }
}

export function Orders() {
  const orders = useSelector((storeState) => storeState.orderModule.orders)
  const loggedInUser = useSelector((storeState) => storeState.userModule.user)

  const [orderFilter, setOrderFilter] = useState('active')

  useEffect(() => {
    loadOrders()
  }, [])

  const visibleOrders = orders.filter(
    (order) =>
      order.seller?.id === loggedInUser?._id &&
      matchesFilter(order, orderFilter),
  )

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

  return (
    <section className="orders">
      <h1 className="orders-title">Manage Orders</h1>

      <div className="orders-filters">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            className={orderFilter === filter ? 'active' : ''}
            onClick={() => setOrderFilter(filter)}
          >
            {filter.toUpperCase()}
          </button>
        ))}
      </div>

      <ul className="orders-list">
        <li className="orders-list-title">
          {orderFilter.toUpperCase()} ORDERS
        </li>
        <li className="order-row order-header">
          <p>BUYER NAME</p>
          <p>GIG</p>
          <p>DUE DATE</p>
          <p>TOTAL</p>
          <p>STATUS</p>
          <p>ACTION</p>
        </li>

        {visibleOrders.map((order) => (
          <li key={order._id} className="order-row">
            <div className="order-buyer">
              <img
                className="order-buyer-img"
                src={order.buyer?.imgUrl || DEFAULT_BUYER_IMG}
                alt=""
              />
              <p>{order.buyer?.fullName}</p>
            </div>

            <p>{order.gig?.name}</p>
            <p>{getFutureDate(order.createdAt, order.package?.deliveryTime)}</p>

            <p className="order-price">
              <img
                className="order-currency-icon"
                src="icons/shekel-icon.png"
                alt="₪"
              />
              {order.totalPrice}
            </p>

            <p
              className={
                order.status === 'Completed'
                  ? 'order-status completed'
                  : 'order-status'
              }
            >
              {order.status}
            </p>

            <div className="order-actions">
              {ACTIONS[order.status]?.map(
                ({ label, nextStatus, className }) => (
                  <button
                    key={nextStatus}
                    className={className}
                    onClick={() => updateStatus(order, nextStatus)}
                  >
                    {label}
                  </button>
                ),
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
