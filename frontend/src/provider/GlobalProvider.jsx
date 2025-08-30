import { createContext, useContext, useEffect, useState } from "react";
import Axios from "../utils/Axios";
import SummaryApi from "../common/SummaryApi";
import { handleAddItemCart } from "../reduxStore/cartSlice";
import { useDispatch, useSelector } from "react-redux";
import AxiosToastError from "../utils/AxiosToastError.js";
import toast from "react-hot-toast";
import priceWithDiscount from '../utils/priceWithDiscount.js'
import { handleAddAddress } from "../reduxStore/addressSlice.js";
export const GlobalContext = createContext(null)

export const useGlobalContext = () => useContext(GlobalContext)

export const GlobalProvider = ({ children }) => {
  const [totalPrice, setTotalPrice] = useState(0)
  const [totalQty, setTotalQty] = useState(0)
  const [noDiscountTotalPrice, setNoDiscountTotalPrice] = useState(0)
  const cartItem = useSelector(state => state.cartItem.cart)
  const user = useSelector(state => state?.user)
  const dispatch = useDispatch()
  const fetchCartItems = async () => {
    try {
      const response = await Axios({
        ...SummaryApi.getCartItem
      })
      const { data: responseData } = response
      if (responseData.success) {
        if (responseData.success) {
          dispatch(handleAddItemCart(responseData.data));
        }

      }
    } catch (error) {
      console.log(error)
    }
  }
  const updateCartItem = async (id, qty) => {
    try {
      const response = await Axios({
        ...SummaryApi.updateCartItemQty,
        data: {
          _id: id,
          qty: qty
        }
      })
      const { data: responseData } = response
      if (responseData.success) {
        //toast.success(responseData.message)
        fetchCartItems()
        return responseData
      }
    } catch (error) {
      AxiosToastError(error)
      return error
    }
  }

  const deleteCartItem = async (cartId) => {
    try {
      const response = await Axios({
        ...SummaryApi.deleteCartItemQty,
        data: {
          _id: cartId
        }
      })

      const { data: responseData } = response
      if (responseData.success) {
        toast.success(responseData.message)
        fetchCartItems()
      }
    } catch (error) {
      AxiosToastError(error)
    }
  }

  useEffect(() => {
    const qty = cartItem.reduce((prev, cur) => {
      return prev + cur.quantity
    }, 0)
    setTotalQty(qty)

    const tPrice = cartItem.reduce((prev, cur) => {
      const priceAfterDiscount = priceWithDiscount(
        cur?.productId?.price,
        cur?.productId?.discount
      )
      return prev + (priceAfterDiscount * cur.quantity)
    }, 0)
    setTotalPrice(tPrice)

    const noDiscountPrice = cartItem.reduce((prev, cur) => {
      return prev + (cur?.productId?.price * cur.quantity)
    }, 0)
    setNoDiscountTotalPrice(noDiscountPrice)
  }, [cartItem])

  const handleLogout = () => {
    localStorage.clear()
    dispatch(handleAddItemCart([]))
  }

  const fetchAddress = async() =>{
    try {
      const response = await Axios({
        ...SummaryApi.getAddress
      })
      const {data: responseData} = response
      if(responseData.success){
        dispatch(handleAddAddress(responseData.data))
      }

    } catch (error) {
      AxiosToastError()
    }
  }

  useEffect(() => {
    fetchCartItems()
    handleLogout()
    fetchAddress()
  }, [user])
  return (
    <GlobalContext.Provider value={{
      fetchCartItems,
      updateCartItem,
      deleteCartItem,
      fetchAddress,
      totalPrice,
      totalQty,
      noDiscountTotalPrice
    }}>
      {children}
    </GlobalContext.Provider>
  )
}
