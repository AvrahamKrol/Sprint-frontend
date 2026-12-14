import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'

import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service'

import { loadGig } from '../store/actions/gig.actions'
import { addOrder } from '../store/actions/order.actions'

import { Rating } from '../cmps/Rating.jsx'
import { ImageGallery } from '../cmps/ImageGallery.jsx'
import { GigPackages } from '../cmps/GigPackages.jsx'
import { GigOrder } from '../cmps/GigOrder.jsx'
import { AuthModal } from '../cmps/AuthModal'
import { getRandomIntInclusive } from '../services/util.service.js'

export function GigDetails() {
  const { gigId } = useParams()
  const gig = useSelector((storeState) => storeState.gigModule.gig)
  const loggedInUser = useSelector((storeState) => storeState.userModule.user)

  const [isOrderOpen, setIsOrderOpen] = useState(false)
  const [selectedPackage, setSelectedPackage] = useState({})
  const [authMode, setAuthMode] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const isSubmittingRef = useRef(false)

  useEffect(() => {
    loadGig(gigId)
  }, [gigId])

  function onClose() {
    setIsOrderOpen(false)
  }

  async function handleOrderContinue(order) {
    if (isSubmittingRef.current) return

    isSubmittingRef.current = true

    setIsSubmitting(true)

    const newOrder = {
      seller: { id: gig.owner._id, fullName: gig.owner.fullName },
      buyer: { id: loggedInUser._id, fullName: loggedInUser.fullName },
      package: {
        type: order.type,
        title: order.title,
        price: order.price,
        deliveryTime: order.deliveryTime,
        revisions: order.revisions,
      },
      gig: {
        _id: gig._id,
        name: gig.title,
        imgUrl: gig.imgUrls[0],
        price: gig.price,
      },
      quantity: order.quantity,
      totalPrice: order.price * order.quantity,
      status: 'Pending',
      createdAt: Date.now(),
    }

    try {
      await addOrder(newOrder)
      showSuccessMsg('Order created successfully')
      onClose()
    } catch (err) {
      const errorMsg = err.response?.data?.err || 'Cannot create order'
      showErrorMsg(errorMsg)
    } finally {
      isSubmittingRef.current = false
      setIsSubmitting(false)
    }
  }

  function handlePackageContinue() {
    if (!loggedInUser) {
      setAuthMode('login')
      return
    } else setAuthMode()

    setIsOrderOpen(true)
  }

  return (
    <section className="gig-details">
      <article className="details-main">
        <h1 className="gig-title">{gig && gig.title}</h1>
        <div className="seller-overview">
          <img
            className="details-avatar"
            src={gig?.owner?.imgUrl || loggedInUser?.imgUrl}
            alt="avatar image"
          />
          <div className="owner-info">
            <p>{gig?.owner?.fullName}</p>
            <div className="owner-rating">
              <Rating rating={gig?.owner?.rate} />
              <span className="rating-count">{gig?.owner?.rate}</span>
              <span className="reviews-count">
                ({getRandomIntInclusive(300, 10000)} reviews)
              </span>
            </div>
          </div>
        </div>
        <div className="loyalty">
          <p>Among my clients</p>
        </div>
        <div className="gig-gallery">
          <ImageGallery images={gig?.imgUrls} />
        </div>
        {gig?.about && (
          <div className="gig-about">
            <h3>About this gig</h3>
            <p>{gig.about}</p>
          </div>
        )}
      </article>
      <article className="details-sidebar">
        <GigPackages
          packages={gig?.packages}
          setIsOrderOpen={handlePackageContinue}
          onSetSelectedPackage={setSelectedPackage}
        />
      </article>
      <GigOrder
        isOpen={isOrderOpen}
        onClose={onClose}
        isSubmitting={isSubmitting}
        onContinue={handleOrderContinue}
        gigPackage={selectedPackage}
        extraFast
      />

      <AuthModal mode={authMode} onClose={() => setAuthMode(null)} />
    </section>
  )
}
