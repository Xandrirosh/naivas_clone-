import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import { Toaster } from 'react-hot-toast'
import FetchUserDetails from './utils/FetchUserDetails'
import { setUserDetails } from './reduxStore/userSlice'
import { useDispatch } from 'react-redux'
import { setAllCategory, setAllSubCategory, setLoadingCategory } from './reduxStore/productSlice'
import SummaryApi from './common/SummaryApi'
import Axios from './utils/Axios'
import { handleAddItemCart } from './reduxStore/cartSlice.js'
const App = () => {
  const dispatch = useDispatch()

  const fetchUser = async () => {
    const userData = await FetchUserDetails()
    dispatch(setUserDetails(userData?.data))
  }

  const fetchCategories = async () => {
    try {
      dispatch(setLoadingCategory(true))
      const response = await Axios({
        ...SummaryApi.getCategories,
      })

      const { data: responseData } = response

      if (responseData.success) {
        dispatch(setAllCategory(responseData.data))


      }

    } catch (error) {

    } finally {
      dispatch(setLoadingCategory(false))
    }
  }

  const fetchSubCategories = async () => {
    try {
      const response = await Axios({
        ...SummaryApi.getSubCategory
      })

      const { data: responseData } = response

      if (responseData.success) {
        dispatch(setAllSubCategory(responseData.data))


      }

    } catch (error) {

    } finally {

    }
  }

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

  useEffect(() => {
    fetchUser()
    fetchCategories()
    fetchSubCategories()
    fetchCartItems()
  }, [])
  return (
    <>
      <Header />
      <main className='lg:min-h-[78vh] min-h-[75vh]'>
        <Outlet />
      </main>
      <Footer />
      <Toaster />
    </>
  )
}

export default App