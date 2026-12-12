import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

import { loadOrders } from '../store/actions/order.actions'

export function BuyerOrders() {
  const orders = useSelector((storeState) => storeState.orderModule.orders)
  const loggedInUser = useSelector((storeState) => storeState.userModule.user)

  const [activeFilter, setActiveFilter] = useState('All')

  useEffect(() => {
    loadOrders()
  }, [])

  // Показываем только заказы текущего покупателя
  const buyerOrders = orders.filter(
    (order) => order.buyer?.id === loggedInUser?._id,
  )

  const filters = ['All', 'Pending', 'Approved', 'Rejected']

  const filteredOrders =
    activeFilter === 'All'
      ? buyerOrders
      : buyerOrders.filter(
          (order) => order.status?.toLowerCase() === activeFilter.toLowerCase(),
        )

  function getCount(filter) {
    if (filter === 'All') return buyerOrders.length

    return buyerOrders.filter(
      (order) => order.status?.toLowerCase() === filter.toLowerCase(),
    ).length
  }

  function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <section className="buyer-orders-page">
      <header className="orders-header">
        <div>
          <h1>My Orders</h1>
          <p>Track and manage your orders</p>
        </div>
      </header>

      <div className="orders-filters">
        {filters.map((filter) => (
          <button
            key={filter}
            className={activeFilter === filter ? 'active' : ''}
            onClick={() => setActiveFilter(filter)}
          >
            {filter} ({getCount(filter)})
          </button>
        ))}
      </div>

      <div className="orders-list">
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order) => (
            <article className="buyer-order-card" key={order._id}>
              <div className="order-gig-image">
                <img src={order.gig?.imgUrl} alt={order.gig?.name || 'Gig'} />
              </div>

              <div className="order-gig-info">
                <span className="order-seller">{order.seller?.fullName}</span>

                <h3>{order.gig?.name}</h3>

                <span className="order-date">
                  {formatDate(order.createdAt)}
                </span>
              </div>

              <div className="order-price">
                <strong>
                  ₪{Number(order.totalPrice || 0).toLocaleString('en-US')}
                </strong>
                <span>
                  {order.quantity}{' '}
                  {order.quantity === 1 ? 'package' : 'packages'}
                </span>
              </div>

              <div className="order-status">
                <span className={`status-badge ${order.status?.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>
            </article>
          ))
        ) : (
          <div className="orders-empty">
            <h3>No orders found</h3>
            <p>
              {activeFilter === 'All'
                ? "You haven't placed any orders yet."
                : `You don't have any ${activeFilter.toLowerCase()} orders.`}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
