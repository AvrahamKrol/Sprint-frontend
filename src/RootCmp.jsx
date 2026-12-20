import { Routes, Route, Navigate } from 'react-router'

import { HomePage } from './pages/HomePage'
import { AboutUs, AboutTeam, AboutVision } from './pages/AboutUs'
import { GigIndex } from './pages/GigIndex.jsx'
import { SellerIndex } from './pages/SallerIndex.jsx'
import { AddGig } from './pages/AddGig.jsx'
import { GigDetails } from './pages/GigDetails'

import { AppHeader } from './cmps/AppHeader'
import { AppFooter } from './cmps/AppFooter'
import { UserMsg } from './cmps/UserMsg.jsx'
import { BuyerOrders } from './pages/BuyerOrders.jsx'
import { ScrollToTop } from './cmps/ScrollToTop.jsx'

export function RootCmp() {
  return (
    <div className="main-container">
      <ScrollToTop />
      <AppHeader />
      <UserMsg />
      <main>
        <Routes>
          <Route path="" element={<HomePage />} />
          <Route path="gig" element={<GigIndex />} />
          <Route path="gig/:gigId" element={<GigDetails />} />
          <Route path="seller" element={<SellerIndex />} />
          <Route path="orders" element={<BuyerOrders />} />
          <Route path="addGig" element={<AddGig />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <AppFooter />
    </div>
  )
}
