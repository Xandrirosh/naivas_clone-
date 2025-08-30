import { createBrowserRouter } from 'react-router-dom'
import App from '../App'
import Home from '../pages/Home'
import SearchPage from '../pages/SearchPage'
import Login from '../pages/Login'
import Register from '../pages/Register'
import ForgotPassword from '../pages/ForgotPassword'
import OtpVerification from '../pages/OtpVerification'
import ResetPassword from '../pages/ResetPassword'
import UserMenuPageMobile from '../pages/UserMenuPageMobile'
import Dashboard from '../layout/Dashboard'
import Profile from '../pages/Profile'
import MyOrder from '../pages/MyOrder'
import Address from '../pages/Address'
import Category from '../pages/Category'
import SubCategory from '../pages/SubCategory'
import UploadProducts from '../pages/UploadProducts'
import ProductList from '../pages/ProductList'
import AdminRoutes from '../layout/AdminRoutes'
import ProductListPage from '../pages/ProductListPage'
import ProductDisplayPage from '../pages/ProductDisplayPage'
import CartMobile from '../pages/CartMobile'
import Checkout from '../pages/Checkout'
import Success from '../pages/Success'
import Cancel from '../pages/Cancel'

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                path: '/',
                element: <Home />
            },
            {
                path: '/search',
                element: <SearchPage />
            },
            {
                path: '/login',
                element: <Login />
            },
            {
                path: '/register',
                element: <Register />
            },
            {
                path: '/forgot-password',
                element: <ForgotPassword />
            },
            {
                path: '/verification-otp',
                element: <OtpVerification />
            },
            {
                path: '/reset-password',
                element: <ResetPassword />
            },
            {
                path: '/user',
                element: <UserMenuPageMobile />
            },
            {
                path: '/dashboard',
                element: <Dashboard />,
                children: [
                    {
                        path: '/dashboard/profile',
                        element: <Profile />
                    },
                    {
                        path: '/dashboard/myorder',
                        element: <MyOrder />
                    },
                    {
                        path: '/dashboard/address',
                        element: <Address />
                    },
                    {
                        path: '/dashboard/category',
                        element: <AdminRoutes><Category /></AdminRoutes>
                    },
                    {
                        path: '/dashboard/sub-category',
                        element: <AdminRoutes><SubCategory /></AdminRoutes>
                    },
                    {
                        path: '/dashboard/upload-product',
                        element: <AdminRoutes><UploadProducts /></AdminRoutes>
                    },
                    {
                        path: '/dashboard/product',
                        element: <AdminRoutes><ProductList /></AdminRoutes>
                    },
                ]
            },
            {
                path: ':category',
                children: [
                    {
                        path: ':subcategory',
                        element: <ProductListPage />
                    }
                ]
            },
            {
                path: 'product/:product',
                element: <ProductDisplayPage />
            },
            {
                path: 'cart',
                element: <CartMobile />
            },
            {
                path: 'checkout',
                element: <Checkout />
            },
            {
                path: 'success',
                element: <Success />
            },
            {
                path: 'cancel',
                element: <Cancel />
            }
        ]
    }
])

export default router