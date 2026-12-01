export const SET_SELLER_CATEGORY = 'SET_SELLER_CATEGORY'

const initialState = {
  sellerCategory: 'orders'
}

export function menuReducer (state = initialState, action = {}) {
  switch (action.type) {
    case SET_SELLER_CATEGORY:
      return { ...state, sellerCategory:action.category }

    default: return state
  }
}