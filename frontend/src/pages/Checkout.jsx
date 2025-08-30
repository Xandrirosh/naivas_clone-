import { useState } from 'react'
import DisplayPriceKSH from '../utils/DisplayPriceKSH'
import { useGlobalContext } from '../provider/GlobalProvider'
import AddAddress from '../components/AddAddress'
import { useSelector } from 'react-redux'
import AxiosToastError from '../utils/AxiosToastError'
import Axios from '../utils/Axios'
import SummaryApi from '../common/SummaryApi'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { loadStripe } from '@stripe/stripe-js'

const Checkout = ({ close }) => {
  const { noDiscountTotalPrice, totalPrice, totalQty, fetchCartItems } = useGlobalContext()
  const [openAddress, setOpenAddress] = useState(false)
  const addressList = useSelector(state => state.address.addressList)
  const [selectAddress, setSelectAddress] = useState(0)
  const cartItemList = useSelector(state => state.cartItem.cart)
  const navigate = useNavigate()

  const handleCashOnDeliveryOrder = async () => {
    try {
      const response = await Axios({
        ...SummaryApi.cashOnDeliveryOrder,
        data: {
          list_items: cartItemList,
          totalAmt: totalPrice,
          subTotalAmt: totalPrice,
          addressId: addressList[selectAddress]?._id
        }
      })

      const { data: responseData } = response

      if (responseData.success) {
        toast.success(responseData.message)
        if (fetchCartItems) {
          fetchCartItems()
        }
        navigate('/success', {
          state: {
            text: 'Order'
          }
        })
      }
    } catch (error) {
      AxiosToastError(error)
    }
  }

  const handleOnlinePayment = async () => {
    try {
      toast.loading('loading...')
      const stripePublicKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY
      const stripePromise = await loadStripe(stripePublicKey)
      const response = await Axios({
        ...SummaryApi.onlinePayment,
        data: {
          list_items: cartItemList,
          totalAmt: totalPrice,
          subTotalAmt: totalPrice,
          addressId: addressList[selectAddress]?._id
        }
      })

      const { data: responseData } = response
       stripePromise.redirectToCheckout({ sessionId: responseData.id })
    } catch (error) {
      AxiosToastError(error)
    }
  }
  return (
    <section className='bg-white min-h-[78vh]'>
      <div className='container mx-auto p-4 flex flex-col lg:flex-row w-full gap-5 justify-between'>
        <div className='w-full'>
          {/**Address*/}
          <h3 className='text-lg font-semibold'>Choose your address</h3>
          <div className='p-2 grid gap-4 border-2 rounded'>
            {
              addressList.map((address, index) => {
                return (
                  <label htmlFor={'address' + index} className={!address.status && 'hidden'}>
                    <div key={'address' + index} className='border rounded bg-blue-50  p-3 flex gap-2 hover:bg-blue-100'>
                      <div>
                        <input type="radio" id={'address' + index} value={index} onChange={(e) => setSelectAddress(e.target.value)} name='address' />
                      </div>
                      <div>
                        <p>{address.address_line}</p>
                        <p>{address.city}</p>
                        <p>{address.state}</p>
                        <p>{address.country} - {address.pincode}</p>
                        <p>{address.mobile}</p>
                      </div>
                    </div>
                  </label>
                )
              })
            }
            <div onClick={() => setOpenAddress(true)} className='h-20 bg-blue-50 border-2 border-dashed rounded flex justify-center items-center cursor-pointer'>
              Add address
            </div>
          </div>

        </div>

        <div className='w-full max-w-md py-4 px-2 border-2 rounded '>
          {/**Summary*/}
          <h3 className='text-lg font-semibold'>Summary</h3>
          <div className="bg-blue-50 p-4 rounded-lg  ">
            <h3 className="font-semibold">Bill details</h3>
            <div className="text-xs flex items-center justify-between ml-1">
              <p>Total Quantity</p>
              <p className="flex items-center gap-2 text-xs font-semibold">{totalQty} Item </p>
            </div>
            <div className="text-xs flex items-center justify-between ml-1">
              <p>Total Bill</p>
              <p className="flex items-center gap-2 text-xs font-semibold"><span className="line-through text-neutral-400">{DisplayPriceKSH(noDiscountTotalPrice)}</span><span>{DisplayPriceKSH(totalPrice)}</span></p>
            </div>
            <div className="text-xs flex items-center justify-between ml-1">
              <p>Delivery Charges</p>
              <p className="flex items-center gap-2 text-xs font-semibold">Free </p>
            </div>
            <div className="text-sm flex items-center justify-between font-semibold">
              <p>Grand Total</p>
              <p className="flex items-center gap-2 text-xs font-semibold"><span>{DisplayPriceKSH(totalPrice)}</span></p>
            </div>
          </div>
          <div className='w-full flex flex-col gap-4'>
            <button onClick={handleOnlinePayment}
              className='py-2 px-4 bg-green-600 hover:bg-green-700 rounded text-white font-semibold'>Online payment</button>
            <button onClick={handleCashOnDeliveryOrder}
              className='py-2 px-4 border-2 border-green-600 text-green-700 font-semibold hover:bg-green-600 hover:text-white '>Cash on delivery</button>
          </div>
        </div>
      </div>
      {
        openAddress && (
          <AddAddress close={() => setOpenAddress(false)} />
        )
      }
    </section>
  )
}

export default Checkout