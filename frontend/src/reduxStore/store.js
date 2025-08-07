import { configureStore } from '@reduxjs/toolkit'
import userReduser from './userSlice'
import productReduser from './productSlice.js'
import cartReducer from './cartSlice.js'

export const store = configureStore({
  reducer: {
    user: userReduser,
    product: productReduser,
    cartItem: cartReducer
  },
})