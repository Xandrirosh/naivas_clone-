import { IoClose } from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";
import { useGlobalContext } from "../provider/GlobalProvider";
import DisplayPriceKSH from "../utils/DisplayPriceKSH";
import { HiOutlineExternalLink } from "react-icons/hi";
import { useSelector } from "react-redux";
import AddToCartButton from "./AddToCartButton";
import priceWithDiscount from "../utils/priceWithDiscount";
import emptyCartImage from '../assets/empty_cart.webp'
import toast from "react-hot-toast";
const DisplayCartItem = ({ close }) => {
  const { noDiscountTotalPrice, totalPrice, totalQty } = useGlobalContext()
  const cartItem = useSelector(state => state.cartItem.cart)
  const user = useSelector(state => state.user)
  const navigate = useNavigate()
  const redirectToCheckoutPage =()=>{
    if(user?._id){
      navigate('/checkout')
      if(close){
        close()
      }
      return
    }
    toast('please login')
  }
  return (
    <section className='bg-neutral-900 fixed top-0 bottom-0 right-0 left-0 bg-opacity-80 z-50'>
      <div className='bg-white w-full max-w-sm min-h-screen max-h-screen ml-auto'>
        <div className="flex items-center justify-between gap-4 shadow-md p-4 ">
          <h2 className="font-semibold">Cart</h2>
          <Link to={'/'} className='lg:hidden'>
            <IoClose size={25} />
          </Link>
          <button onClick={close} className="hidden lg:block">
            <IoClose size={25} />
          </button>
        </div>
        <div className="min-h-[80vh] max-h-[calc(100vh-120px)] bg-blue-100 p-2 flex flex-col gap-2">
          {/** display items*/}
          {
            cartItem[0] ? (
              <>
                <div className="flex items-center justify-between px-4 py-2 gap-2 bg-blue-200 text-blue-600 rounded-full">
                  <p>Your total savings</p>
                  <p>{DisplayPriceKSH(noDiscountTotalPrice - totalPrice)}</p>
                </div>
                <div className="bg-white rounded-lg p-4 grid gap-4 overflow-auto">
                  {
                    cartItem[0] && (
                      cartItem.map((item, index) => {
                        return (
                          <div key={item?._id+'cartitemdisplay'} className="flex w-full gap-4 ">
                            <div className="w-20 h-20 border rounded ">
                              <img
                                src={item?.productId?.image[0]}
                                alt=""
                                className="object-scale-down w-20 h-20"
                              />
                            </div>
                            <div className="text-xs w-full">
                              <p className="text-ellipsis line-clamp-2 font-semibold">{item?.productId?.name}</p>
                              <p className="">{item?.productId?.unit}</p>
                              <p className="bg-green-200 rounded w-fit font-semibold">{DisplayPriceKSH(priceWithDiscount(item?.productId?.price, item?.productId?.discount))}</p>
                            </div>
                            <div className="">
                              <AddToCartButton data={item?.productId} />
                            </div>
                          </div>
                        )
                      })
                    )
                  }
                </div>
                <div className="bg-white p-4 rounded-lg  ">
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
              </>
            ) : (
              <div className="bg-white flex flex-col justify-center items-center">
                <img
                  src={emptyCartImage}
                  alt=""
                  className="w-full h-full object-scale-down"
                />
                <Link to={'/'} onClick={close} className="bg-green-600 px-4 py-1 rounded-full text-white">Shop Now</Link>

              </div>
            )
          }
          {
            cartItem[0] && (
              <div className="p-2">
                <div className="bg-green-700 text-white sticky bottom-3 rounded font-semibold px-4 py-3 text-sm flex items-center justify-between gap-3">
                  <div>
                    {DisplayPriceKSH(totalPrice)}
                  </div>
                  <button onClick={redirectToCheckoutPage} className="flex items-center gap-1 cursor-pointer">
                    Proceed
                    <span><HiOutlineExternalLink size={18} /></span>
                  </button>
                </div>
              </div>
            )
          }

        </div>

      </div>
    </section>
  )
}

export default DisplayCartItem