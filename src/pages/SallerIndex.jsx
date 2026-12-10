import { useSelector } from "react-redux"

import { Orders } from "../cmps/Orders"
import { SellerGigs } from "../cmps/SellerGigs"

export function SellerIndex(){

    const sellerCategory = useSelector((storeState) => storeState.menuModule.sellerCategory)

    return <section className="seller-container full">
    {sellerCategory==='orders' && <Orders />}
    {sellerCategory==='gigs' && <SellerGigs />}
    </section>
}