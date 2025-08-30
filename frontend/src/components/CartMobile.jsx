import React from 'react'
import { useGlobalContext } from '../provider/GlobalProvider'
import { TiShoppingCart } from 'react-icons/ti'
import DisplayPriceKSH from '../utils/DisplayPriceKSH'
import { FiExternalLink } from "react-icons/fi";
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux';

const CartMobile = () => {
    const { totalPrice, totalQty } = useGlobalContext()
    const cartItem = useSelector(state => state.cartItem.cart)
    return (
        <>
            {
                cartItem[0] && (
                    <div className='sticky bottom-4 p-2'>
                        <div className='bg-green-700 px-2 py-1 rounded text-neutral-100 text-sm flex items-center justify-between gap-4 lg:hidden'>
                            <div className='flex items-center gap-2'>
                                <div className='p-2 bg-green-600 w-fit rounded'>
                                    <TiShoppingCart />
                                </div>
                                <div className='text-xs' >
                                    <p>{totalQty} items</p>
                                    <p>{DisplayPriceKSH(totalPrice)}</p>
                                </div>
                            </div>
                            <Link to={'/cart'} className='flex items-center gap-1'>
                                <span className='text-xs'>View Cart</span>
                                <FiExternalLink />
                            </Link>
                        </div>
                    </div>
                )
            }
        </>

    )
}

export default CartMobile