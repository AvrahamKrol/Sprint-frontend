import { useEffect, useState } from 'react'

import { formatPrice } from '../helpers/formatTime'

export function GigPackages({
  packages = [],
  setIsOrderOpen,
  onSetSelectedPackage,
}) {
  const [selectedPackage, setSelectedPackage] = useState(0)
  const currentPackage = packages[selectedPackage]

  useEffect(() => {
    onSetSelectedPackage(currentPackage)
  }, [currentPackage])

  if (!packages?.length) return null

  return (
    <section className="gig-packages">
      <div className="package-tabs">
        {packages.map((pack, idx) => (
          <button
            key={pack.type}
            className={selectedPackage === idx ? 'active' : ''}
            onClick={() => setSelectedPackage(idx)}
          >
            {pack.title}
          </button>
        ))}
      </div>

      <div className="package-content">
        <h3>{`${currentPackage.title} Starts At`}</h3>
        <div className="package-price-container">
          <h3>
            <span>₪</span>
            {formatPrice(currentPackage.price)}
          </h3>
          <p>Includes taxes and service fees</p>
        </div>

        <p className="package-desc">
          <span>{currentPackage.title + ' '}</span>
          {currentPackage.description}
        </p>

        <ul className="package-info">
          <li>
            <div className="package-info-item">
              <img src="/icons/time-icon.svg" alt="" />
              <span>{currentPackage.deliveryTime}-day delivery</span>
            </div>

            <div className="package-info-item">
              <img src="/icons/revision-icon.svg" alt="" />
              <span>{currentPackage.revisions} revisions</span>
            </div>
          </li>
          <li className="package-list-item">
            <div>
              <img src="/icons/v-icon.svg" alt="v icon" />
              <span>Source code</span>
            </div>
            <div>
              <img src="/icons/v-icon.svg" alt="v icon" />
              <span>Detailed code comments</span>
            </div>
            <div>
              <img src="/icons/v-icon.svg" alt="v icon" />
              <span>Design customization</span>
            </div>
            <div>
              <img src="/icons/v-icon.svg" alt="v icon" />
              <span>Responsive design</span>
            </div>
          </li>
        </ul>
        <button className="continue-btn" onClick={setIsOrderOpen}>
          Continue
          <span>
            <img src="/icons/arrow-right.svg" alt="arrow to right icon" />
          </span>
        </button>
      </div>
    </section>
  )
}
