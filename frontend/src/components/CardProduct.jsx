import { useState } from 'react'
import DisplayPriceKSH from '../utils/DisplayPriceKSH'
import { Link } from 'react-router-dom'
import validUrlConvert from '../utils/validUrlConvert'
import priceWithDiscount from '../utils/priceWithDiscount'
import SummaryApi from '../common/SummaryApi.js'
import Axios from '../utils/Axios.js'
import AxiosToastError from '../utils/AxiosToastError.js'
import toast from 'react-hot-toast'

const CardProduct = ({ data }) => {
    const url = `/product/${validUrlConvert(data.name)}-${data._id}`
    const [loading, setLoading]=useState(false)

    const handleAddToCart =async (e)=>{
        e.preventDefault()
        e.stopPropagation()
        try {
           setLoading(true) 
           const response = await Axios({
            ...SummaryApi.addToCart,
            data:{
                productId : data?._id
            }
           })
          const {data: responseData} = response
          if(responseData.success){
            toast.success(responseData.message)
          }
        } catch (error) {
          AxiosToastError(error)  
        }finally{
            setLoading(false)
        }
    }
    return (
        <Link to={url} className='border py-1 lg:p-4 grid gap-1 lg:gap-3 min-w-32  max-w-36 lg:max-w-52 lg:min-w-52 rounded bg-white'>
            <div className='min-h-20 w-full max-h-24 lg:max-h-32 rounded overflow-hidden'>
                <img
                    src={data.image[0]}
                    alt=""
                    className='w-full h-full object-scale-down lg:scale-125'
                />
            </div>
            <div className='text-green-600 p-1  bg-green-100 rounded  text-xs w-fit px-2 '>
                10 min
            </div>
            <div className='px-2 lg:px-0 font-medium text-ellipsis text-sm lg:text-base line-clamp-2'>
                {data.name}
            </div>
            <div className='flex items-center gap-2 px-2 lg:px-0  text-sm lg:text-base'>
                {data.unit}
                <span>
                    {
                        Boolean(data.discount) && (
                            <p className='text-green-500 bg-green-100 px-1 rounded text-sm'>{data.discount}% off</p>
                        )
                    }
                </span>
            </div>
            <div className='px-2 lg:px-0  flex items-center justify-between  gap-1 lg:gap-3 text-sm lg:text-base'>
                <div className='font-semibold '>
                    {DisplayPriceKSH(priceWithDiscount(data.price, data.discount))}
                </div>
                <div className=''>
                    {
                        data.stock === 0 ? (
                            <p className='text-red-600 font-semibold text-sm text-center'>Out of Stock</p>
                        ) : (
                            <button onClick={handleAddToCart} className='bg-green-600 hover:bg-green-700  py-0 lg:py-1 px-1 lg:px-2 rounded text-white '>Add</button>
                        )
                    }
                </div>
            </div>
        </Link>
    )
}

export default CardProduct