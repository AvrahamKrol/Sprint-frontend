import { useEffect, useState } from 'react'

export function GigOrder({
  isOpen,
  onClose,
  onContinue,
  isSubmitting,
  gigPackage,
}) {
  if (!gigPackage) return

  const [quantity, setQuantity] = useState(1)

  const total = gigPackage.price * quantity

  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(ev) {
      if (ev.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  function handleContinue() {
    onContinue({ ...gigPackage, quantity, status: 'pending' })
  }

  return (
    <section className="order-drawer-overlay" onMouseDown={onClose}>
      <aside
        className="order-drawer"
        onMouseDown={(ev) => ev.stopPropagation()}
      >
        <header className="order-drawer-header">
          <h4>
            <span>Order options</span>
          </h4>
          <button onClick={onClose}>
            <img src="/icons/close-icon.svg" alt="" />
          </button>
        </header>

        <main className="order-drawer-content">
          <section className="order-package">
            <div className="order-package-top">
              <h3>{gigPackage.title}</h3>
              <div className="package-price">
                <span className="currency">₪</span>
                <span>{total.toLocaleString()}</span>
              </div>
            </div>

            <p>
              <strong>{gigPackage.title}</strong> {gigPackage.description}
            </p>

            <div className="order-package-quantity">
              <span>Gig Quantity</span>

              <div className="quantity-control">
                <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
                  <img src="/icons/minus-icon.svg" alt="minus icon" />
                </button>

                <span>{quantity}</span>

                <button onClick={() => setQuantity((q) => q + 1)}>
                  <img src="/icons/plus-icon.svg" alt="plus icon" />
                </button>
              </div>
            </div>
          </section>

          <section className="order-summary">
            <h3>₪{total.toLocaleString()}</h3>
            <p>Includes taxes and service fees</p>
            <span>Single order</span>

            <hr />

            <ul>
              <li>
                <span>
                  <img src="/icons/package-icon.svg" alt="package icon" />{' '}
                </span>
                {gigPackage.title} package
              </li>
              <li>
                <span>
                  <img src="/icons/time-icon.svg" alt="delivery icon" />
                </span>{' '}
                <span>{gigPackage.deliveryTime}-day delivery</span>
              </li>
              <li>
                <span>
                  <img src="/icons/revision-icon.svg" alt="revision icon" />
                </span>{' '}
                {gigPackage.revisions} revisions
              </li>
            </ul>
          </section>
        </main>

        <footer className="order-drawer-footer">
          <button onClick={handleContinue} disabled={isSubmitting}>
            {isSubmitting ? 'Creating order...' : 'Continue'}
            {!isSubmitting && <span>(₪{total.toLocaleString()})</span>}
          </button>
          <p>You won’t be charged yet</p>
        </footer>
      </aside>
    </section>
  )
}
