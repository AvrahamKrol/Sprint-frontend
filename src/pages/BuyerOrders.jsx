import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

import { loadOrders } from '../store/actions/order.actions'
import { getFutureDate } from '../services/util.service'

export function BuyerOrders() {
  const orders = useSelector((state) => state.orderModule.orders)
  const loggedInUser = useSelector((state) => state.userModule.user)

  const [activeFilter, setActiveFilter] = useState('All')

  useEffect(() => {
    loadOrders()
  }, [])

  const buyerOrders = (orders || []).filter(
    (order) => order.buyer?.id === loggedInUser?._id,
  )

  const filters = ['Active', 'Completed', 'Cancelled', 'All']

  function isActive(order) {
    return ['Pending', 'Approved'].includes(order.status)
  }

  function getFilteredOrders() {
    switch (activeFilter) {
      case 'Active':
        return buyerOrders.filter(isActive)

      case 'Completed':
        return buyerOrders.filter((order) => order.status === 'Completed')

      case 'Cancelled':
        return buyerOrders.filter((order) => order.status === 'Rejected')

      default:
        return buyerOrders
    }
  }

  function getCount(filter) {
    if (filter === 'All') return buyerOrders.length

    if (filter === 'Active') {
      return buyerOrders.filter(isActive).length
    }

    if (filter === 'Completed') {
      return buyerOrders.filter((order) => order.status === 'Completed').length
    }

    if (filter === 'Cancelled') {
      return buyerOrders.filter((order) => order.status === 'Rejected').length
    }

    return 0
  }

  function getStatusLabel(order) {
    if (order.status === 'Rejected') return 'Cancelled'
    return order.status
  }

  function getColorDate(status) {
    if (status === 'Rejected') {
      return 'red'
    } else if (status === 'Completed') {
      return 'green'
    } else return ''
  }

  function getDueDate(order) {
    return getFutureDate(order.createdAt, order.package?.deliveryTime)
  }

  const filteredOrders = getFilteredOrders()

  return (
    <section className="buyer-orders-page">
      <h1>My Orders</h1>

      <div className="orders-filters">
        {filters.map((filter) => (
          <button
            key={filter}
            className={activeFilter === filter ? 'active' : ''}
            onClick={() => setActiveFilter(filter)}
          >
            <span>{filter}</span>
            <span className="filter-count">{getCount(filter)}</span>
          </button>
        ))}
      </div>

      <div className="orders-table">
        <h3>{activeFilter.toUpperCase()} ORDERS</h3>

        <div className="orders-table-header">
          <span>GIG</span>
          <span>SELLER</span>
          <span>DUE ON</span>
          <span>TOTAL</span>
          <span>STATUS</span>
        </div>

        {filteredOrders.length > 0 ? (
          filteredOrders.map((order) => (
            <article className="buyer-order-row" key={order._id}>
              <div className="buyer-gig">
                <img src={order.gig?.imgUrl} alt={order.gig?.name || 'Gig'} />
                <span>{order.gig?.name}</span>
              </div>

              <span>{order.seller?.fullName}</span>

              <span className={getColorDate(order.status)}>
                {getDueDate(order)}
              </span>

              <strong>
                ₪{Number(order.totalPrice || 0).toLocaleString('en-US')}
              </strong>

              <span className={`status-badge ${order.status?.toLowerCase()}`}>
                {getStatusLabel(order)}
              </span>
            </article>
          ))
        ) : (
          <div className="orders-empty">
            <h3>No orders found</h3>
            <p>You don't have any orders in this category.</p>
          </div>
        )}
      </div>
    </section>
  )
}
