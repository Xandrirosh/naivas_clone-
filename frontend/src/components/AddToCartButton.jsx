import { useEffect, useState } from 'react'
import { useGlobalContext } from '../provider/GlobalProvider'
import Axios from '../utils/Axios'
import SummaryApi from '../common/SummaryApi'
import AxiosToastError from '../utils/AxiosToastError'
import toast from 'react-hot-toast'
import Loading from './Loading'
import { useSelector } from 'react-redux'
import { FaMinus } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";

const AddToCartButton = ({ data }) => {
    const { fetchCartItems, updateCartItem, deleteCartItem } = useGlobalContext()
    const [loading, setLoading] = useState(false)
    const cartItem = useSelector(state => state.cartItem.cart)
    const [isAvailable, setIsAvailable] = useState(false)
    const [qty, setQty] = useState(0)
    const [cartItemDetails, setCartItemDetails] = useState()

    const handleAddToCart = async (e) => {
        e.preventDefault()
        e.stopPropagation()
        try {
            setLoading(true)
            const response = await Axios({
                ...SummaryApi.addToCart,
                data: {
                    productId: data?._id
                }
            })
            const { data: responseData } = response
            if (responseData.success) {
                toast.success(responseData.message)
                if (fetchCartItems) {
                    fetchCartItems()
                }
            }
        } catch (error) {
            AxiosToastError(error)
        } finally {
            setLoading(false)
        }
    }
    //check if this item is in the cart or not 
    useEffect(() => {
        const checkingItem = cartItem.some(item => item.productId._id === data._id)
        setIsAvailable(checkingItem)
        const product = cartItem.find(item => item.productId._id === data._id)
        setQty(product?.quantity)
        setCartItemDetails(product)
    }, [data, cartItem])

    const increaseQty = async (e) => {
        e.preventDefault()
        e.stopPropagation()

        const response = await updateCartItem(cartItemDetails?._id, qty + 1)

        if (response.success) {
            toast.success('item added')
        }
    }

    const decreaseQty = async (e) => {
        e.preventDefault()
        e.stopPropagation()
        if (qty === 1) {
            deleteCartItem(cartItemDetails?._id)
        } else {
            const response = await updateCartItem(cartItemDetails?._id, qty - 1)
            if (response.success) {
                toast.success('item removed')
            }
        }
    }
    return (
        <div className='w-full max-w-[150px]'>
            {
                isAvailable ? (
                    <div className='lg:flex '>
                        <button onClick={increaseQty} className='bg-green-600 hover:bg-green-700 text-white rounded flex-1 p-1 flex items-center justify-center '><FaPlus /></button>
                        <p className=' flex-1  font-semibold px-1'>{qty}</p>
                        <button onClick={decreaseQty} className='bg-green-600 hover:bg-green-700 text-white rounded flex-1  p-1 flex items-center justify-center'><FaMinus /></button>
                    </div>
                ) : (
                    <button onClick={handleAddToCart} className='bg-green-600 hover:bg-green-700  py-0 lg:py-1 px-1 lg:px-2 rounded text-white '>
                        {
                            loading ? <Loading /> : 'Add'
                        }
                    </button>
                )
            }

        </div>
    )
}

export default AddToCartButton