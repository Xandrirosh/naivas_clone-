import { useEffect, useState } from 'react'
import logo from '../assets/Naivas-Logo.jpg'
import Search from './Search'
import { Link, useNavigate } from 'react-router-dom'
import { FaRegUserCircle } from "react-icons/fa";
import { BsCart4 } from "react-icons/bs";
import UseMobile from '../hooks/UseMobile';
import { useSelector } from 'react-redux';
import { GoTriangleDown } from "react-icons/go";
import { GoTriangleUp } from "react-icons/go";
import UserMenu from './UserMenu';
import DisplayPriceKSH from '../utils/DisplayPriceKSH';
import { useGlobalContext } from '../provider/GlobalProvider';
import DisplayCartItem from './DisplayCartItem';
const Header = () => {
    const [isMobile] = UseMobile()
    const isSearchPage = location.pathname === '/search'
    const navigate = useNavigate()
    const user = useSelector((state) => state?.user)
    const [openUserMenu, setOpenUserMenu] = useState(false)
    const [openCartSection, setOpenCartSection] = useState(false)
    const cartItem = useSelector(state => state.cartItem.cart)
    //  const [totalPrice, setTotalPrice] = useState(0)
    //  const [totalQty, setTotalQty] = useState(0)
    const { totalPrice, totalQty } = useGlobalContext()

    const redirectToLogin = () => {
        navigate('/login')
    }

    const handleCloseUserMenu = () => {
        setOpenUserMenu(false)
    }

    const handleMobileUser = () => {
        if (!user._id) {
            navigate('/login')
            return
        }
        navigate('/user')
    }

    {/**  useEffect(() => {
        const qty = cartItem.reduce((prev, cur)=>{
            return prev + cur.quantity
        },0)
        setTotalQty(qty)

         const tPrice = cartItem.reduce((prev, cur)=>{
            return prev + (cur.productId.price * cur.quantity)
        },0)
        setTotalPrice(tPrice)
    }, [cartItem])*/}
    return (
        <header className='lg:h-20 h-24 lg:shadow-lg sticky top-0 z-40 flex  flex-col justify-center gap-1 bg-white'>
            {
                !(isSearchPage && isMobile) && (
                    <div className='container mx-auto flex items-center px-2 justify-between'>
                        <Link to={'/'} className='h-full flex justify-center items-center'>
                            <img
                                src={logo}
                                width={170}
                                height={60}
                                alt="logo"
                                className='hidden lg:block outline-none'
                            />
                            <img
                                src={logo}
                                width={120}
                                height={60}
                                alt="logo"
                                className='lg:hidden outline-none' />
                        </Link>
                        {/**Search */}
                        <div className='hidden lg:block'>
                            <Search />
                        </div>
                        {/**login and cart */}
                        <div className=''>
                            {/**mobile version */}
                            <button className='text-neutral-600 lg:hidden' onClick={handleMobileUser}>
                                <FaRegUserCircle size={26} />
                            </button>

                            {/**desktop version */}
                            <div className='hidden lg:flex items-center gap-10'>
                                {
                                    user?._id ? (
                                        <div className='relative'>

                                            <div onClick={() => setOpenUserMenu(prev => !prev)} className='flex items-center gap-1 select-none cursor-pointer'>
                                                <p>Account</p>
                                                {
                                                    openUserMenu ? (
                                                        <GoTriangleUp size={25} />
                                                    ) : (

                                                        <GoTriangleDown size={25} />
                                                    )
                                                }
                                                {
                                                    openUserMenu && (
                                                        <div className='absolute right-0 top-12'>
                                                            <div className='bg-white rounded p-4 min-w-52 lg:shadow-lg'>
                                                                <UserMenu close={handleCloseUserMenu} />
                                                            </div>
                                                        </div>
                                                    )
                                                }
                                            </div>

                                        </div>
                                    ) : (
                                        <button onClick={redirectToLogin} className='text-lg px-2'>Login</button>
                                    )
                                }
                                <button onClick={()=>setOpenCartSection(true)} className='flex items-center bg-green-800 hover:bg-green-700 px-3 py-3 rounded text-white'>
                                    {/**cart icon  */}
                                    <div className='animate-bounce'>
                                        <BsCart4 size={28} />
                                    </div>
                                    <div className='font-semibold text-sm'>
                                        {
                                            cartItem[0] ? (
                                                <div>
                                                    <p> {totalQty} items</p>
                                                    <p>{DisplayPriceKSH(totalPrice)}</p>
                                                </div>
                                            ) : (
                                                <p>My Cart</p>
                                            )
                                        }
                                    </div>
                                </button>
                            </div>
                        </div>

                    </div>
                )
            }
            <div className='container mx-auto px-2 lg:hidden'>
                <Search />
            </div>
            {
                openCartSection && (
                    <DisplayCartItem close={()=>setOpenCartSection(false)}/>
                )
            }
        </header>
    )
}

export default Header