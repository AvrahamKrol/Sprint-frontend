import { store } from "../store";
import { SET_SELLER_CATEGORY } from "../reducers/menu.reducer";

export function setSellerCategory(category){
    store.dispatch({type:SET_SELLER_CATEGORY,category})
}