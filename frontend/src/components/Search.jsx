import React, { useEffect, useState } from 'react'
import { FaSearch } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";
import { TypeAnimation } from 'react-type-animation';
import { Link, useLocation, useNavigate } from 'react-router-dom'
import UseMobile from '../hooks/UseMobile';
const Search = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [isSearchPage, setIsSearchPage] = useState(false)
  const params = useLocation()
  const searchText = params?.search?.slice(3)
  const [isMobile] = UseMobile()
  useEffect(() => {
    const isSearch = location.pathname === '/search'
    setIsSearchPage(isSearch)
  })
  const redirectToSearchPage = () => {
    navigate('/search')
  }

  const handleOnChange = (e) => {
    const value = e.target.value
    const url = `/search?q=${value}`
    navigate(url)
  }

  return (
    <div className=' w-full min-w-[300px] lg :min-w-[420px]lg:h-12 h-8 rounded-lg border overflow-hidden flex  items-center text-neutral-500 bg-slate-50 text-sm group focus-within:border-primary-200'>
      <div>
        {
          (isMobile && isSearchPage) ? (
            <Link to={'/'} className='flex justify-center items-center h-full p-2 m-1 group-focus-within:text-primary-200 bg-white rounded-full shadow-md'>
              <FaArrowLeft />
            </Link>
          ) : (
            <button className='flex justify-center items-center h-full p-3 group-focus-within:text-primary-200'>
              <FaSearch />
            </button>
          )
        }
      </div>
      <div className='w-full h-full'>
        {
          !isSearchPage ? (
            //not in search page
            <div onClick={redirectToSearchPage} className='w-full h-full flex items-center text-sm '>
              <TypeAnimation
                sequence={[
                  // Same substring at the start will only be typed out once, initially
                  'search "dairy,bread & eggs"',
                  1000, // wait 1s before replacing "Mice" with "Hamsters"
                  'search "tea, coffee & health drinks"',
                  1000,
                  'search "sauces & spreads"',
                  1000,
                  'search "snacks & munchies"',
                  1000,
                  'search "cold drinks & juice"',
                  1000,
                  'search "bakery & biscuits"',
                  1000,
                  'search "breakfast & instant foods"',
                  1000,
                  'search "food stuffs"',
                  1000,
                  'search "fruits and vegetables"',
                  1000,
                  'search "pharma & wellness"',
                  1000,
                  'search "pet care"',
                  1000,
                  'search "personal care"',
                  1000,
                  'search "home & office stuff"',
                  1000,
                  'search "chicken, meat & fish"',
                  1000,
                  'search "baby care"',
                  1000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </div>
          ) : (
            //in search page
            <div className='w-full h-full'>
              <input
                type="text"
                placeholder='search for flour oil and more '
                autoFocus
                defaultValue={searchText}
                className='w-full h-full bg-transparent outline-none'
                onChange={handleOnChange}
              />
            </div>
          )
        }
      </div>

    </div>
  )
}

export default Search