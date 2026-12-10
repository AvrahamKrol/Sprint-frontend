import { useEffect, useState } from 'react'

import time from '../../public/icons/time-icon.svg'
import revision from '../../public/icons/revision-icon.svg'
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
            <img src={time} alt="" />
            <span>{currentPackage.deliveryTime}-day delivery</span>
          </li>
          <li>
            <img src={revision} alt="" />
            <span>{currentPackage.revisions} revisions</span>
          </li>
        </ul>
        <button className="continue-btn" onClick={setIsOrderOpen}>
          Continue
        </button>
      </div>
    </section>
  )
}
