import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import { Toaster } from 'react-hot-toast'
import FetchUserDetails from './utils/FetchUserDetails'
import { setUserDetails } from './reduxStore/userSlice'
import { useDispatch } from 'react-redux'
import { setAllCategory, setAllSubCategory, setLoadingCategory } from './reduxStore/productSlice'
import SummaryApi from './common/SummaryApi'
import Axios from './utils/Axios'
import { GlobalProvider } from './provider/GlobalProvider'
import CartMobile from './components/CartMobile'
const App = () => {
  const dispatch = useDispatch()
  const location = useLocation()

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

  useEffect(() => {
    fetchUser()
    fetchCategories()
    fetchSubCategories()
    // fetchCartItems()
  }, [])
  return (
    <GlobalProvider>
      <Header />
      <main className='lg:min-h-[78vh] min-h-[75vh]'>
        <Outlet />
      </main>
      <Footer />
      <Toaster />
      {
        location.pathname !== '/checkout' &&(
          <CartMobile />
        )
      }
    </GlobalProvider>
  )
}

export default App