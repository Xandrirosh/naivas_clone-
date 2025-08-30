import { useParams } from 'react-router-dom'
import SummaryApi from '../common/SummaryApi'
import Axios from '../utils/Axios'
import { useEffect, useRef, useState } from 'react'
import AxiosToastError from '../utils/AxiosToastError'
import { FaAngleRight, FaAngleLeft } from "react-icons/fa";
import DisplayPriceKSH from '../utils/DisplayPriceKSH.js'
import Divider from '../components/Divider'
import Image1 from '../assets/minute_delivery.png'
import Image2 from '../assets/Best_Prices_Offers.png'
import Image3 from '../assets/Wide_Assortment.png'
import priceWithDiscount from '../utils/priceWithDiscount.js'
import AddToCartButton from '../components/AddToCartButton.jsx'
const ProductDisplayPage = () => {
  const params = useParams()
  let productId = params?.product?.split('-')?.slice(-1)[0]
  const [data, setData] = useState({
    name: '',
    image: []
  })
  const [loading, setLoading] = useState(false)
  const [image, setImage] = useState(0)
  const imageContainer = useRef()

  const fetchProductDetails = async () => {
    try {
      const response = await Axios({
        ...SummaryApi.getProductDetails,
        data: {
          productId: productId
        }
      })
      const { data: responseData } = response
      if (responseData.success) {
        setData(responseData.data)
      }
    } catch (error) {
      AxiosToastError(error)
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    fetchProductDetails()
  }, [params])

  const handleScrollRight = () => {
    imageContainer.current.scrollLeft += 100
  }

  const handleScrollLeft = () => {
    imageContainer.current.scrollLeft -= 100
  }

  return (
    <section className='container mx-auto p-4 grid lg:grid-cols-2 '>
      <div className=''>
        <div className='bg-white w-full h-full rounded min-h-56 max-h-56 lg:min-h-[65vh] lg:max-h-[65vh] '>
          <img
            src={data.image[image]}
            alt="image"
            className='w-full h-full object-scale-down rounded'
          />
        </div>
        <div className='flex justify-center items-center gap-3 my-2'>
          {
            data.image.map((img, index) => {
              return (
                <div
                  key={img + index + 'point'}
                  className={`w-3 h-3 lg:w-5 lg:h-5 rounded-full ${index === image ? 'bg-green-600' : 'bg-slate-200'
                    }`}
                />
              )
            })
          }
        </div>
        <div className='grid relative'>
          <div className='flex justify-center z-10 items-center gap-3 overflow-x-scroll scrollbar-none'>
            {
              data.image.map((img, index) => {
                return (
                  <div className='w-20 h-20 min-h-20 min-w-20 cursor-pointer shadow-md' key={img + index}>
                    <img
                      src={img}
                      alt="min product"
                      className='w-full h-full object-scale-down'
                      onClick={() => setImage(index)}
                    />
                  </div>
                )
              })
            }
          </div>
          <div ref={imageContainer} className='absolute w-full h-full flex justify-between '>
            <button onClick={handleScrollLeft} className='bg-white rounded-full shadow-md p-2 m-2 hidden lg:block'>
              <FaAngleLeft />

            </button>
            <button onClick={handleScrollRight} className='bg-white rounded-full shadow-md p-2 m-2 hidden lg:block'>
              <FaAngleRight />
            </button>
          </div>
        </div>
        <div className='my-4 hidden lg:block md:block sm:block'>
          <div>
            <p className='font-semibold'>Description</p>
            <p className='text-sm'>{data.description}</p>
          </div>
          <div>
            <p className='font-semibold'>Unit</p>
            <p className='text-sm'>{data.unit}</p>
          </div>
          {
            data?.more_details &&
            Object.keys(data.more_details).map((element, index) => (
              <div key={element}>
                <p className='font-semibold'>{element}</p>
                <p className='text-sm'>{data.more_details[element]}</p>
              </div>
            ))
          }

        </div>
      </div>
      <div className='p-4 lg:pl-7 text-base lg:text-lg'>
        <p className='bg-green-300 w-fit px-2 rounded-full text-sm'>10 Min</p>
        <h2 className='font-semibold lg:text-3xl text-md'>{data.name}</h2>
        <p className='bg-green-300 w-fit px-1 text-sm rounded'>{data.unit}</p>
        <Divider />
        <div>
          <p>Price</p>
          <div className='flex items-center gap-2'>
            <div className='border border-green-600 px-3 py-1 rounded bg-green-50 w-fit' >
              <p className='font-semibold text-lg lg:text-xl text-green-700'>{DisplayPriceKSH(priceWithDiscount(data.price, data.discount))}</p>
            </div>
            {
              Boolean(data.discount) && (
                <p className='line-through text-sm text-neutral-500'>{DisplayPriceKSH(data.price)}</p>
              )
            }
            {
              Boolean(data.discount) && (
                <p className='font-semibold text-green-600 '>{data.discount}% <span className='text-sm text-neutral-500'>Discount</span></p>
              )
            }
          </div>
          {
            data.stock === 0 ? (
              <p className='text-red-600 font-semibold text-sm'>Out of Stock</p>
            ) : (
              //<button className='my-2 px-4 py-1 bg-green-600 hover:bg-green-700 text-white rounded'>Add</button>
              <div className='my-2 flex'>
                <AddToCartButton data={data}/>
              </div>
            )
          }

          <h2 className='font-semibold'>Why shop from Naivas ?</h2>
          <div className='flex items-center gap-4 my-2'>
            <div>
              <img
                src={Image1}
                alt="super fast delivery"
                className=' w-20 h-16 md:w-20 md:h-20 lg:w-20 lg:h-20 '
              />
            </div>
            <div className='text-sm '>
              <h2 className='font-semibold'>Super fast delivery</h2>
              <p >Get your order delivered to your door step at the earliest form our stores near you.</p>
            </div>
          </div>
          <div className='flex items-center gap-4 my-2'>
            <div>
              <img
                src={Image2}
                alt="best price offers"
                className=' w-16 h-16 md:w-20 md:h-20 lg:w-20 lg:h-20 '
              />
            </div>
            <div className='text-sm '>
              <h2 className='font-semibold'>Best prices & offers</h2>
              <p >Best price destination with offers directly from the manufactures.</p>
            </div>
          </div>
          <div className='flex items-center gap-4 my-2'>
            <div>
              <img
                src={Image3}
                alt="Wide Assortment"
                className=' w-20 h-16 md:w-20 md:h-20 lg:w-20 lg:h-20 rounded-full '
              />
            </div>
            <div className='text-sm '>
              <h2 className='font-semibold'>Wide Assortment</h2>
              <p >Choose from 5000+ products across food , personal care , household & other categories.</p>
            </div>
          </div>
        </div>
        {/** only for mobile*/}
        <div className='my-4  hidden:block hidden:block hidden:block'>
          <div>
            <p className='font-semibold'>Description</p>
            <p className='text-sm'>{data.description}</p>
          </div>
          <div>
            <p className='font-semibold'>Unit</p>
            <p className='text-sm'>{data.unit}</p>
          </div>
          {
            data?.more_details &&
            Object.keys(data.more_details).map((element, index) => (
              <div key={element}>
                <p className='font-semibold'>{element}</p>
                <p className='text-sm'>{data.more_details[element]}</p>
              </div>
            ))
          }

        </div>
      </div>
    </section>
  )
}

export default ProductDisplayPage