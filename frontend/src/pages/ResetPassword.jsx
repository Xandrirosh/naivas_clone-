import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FaEyeSlash } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import SummaryApi from '../common/SummaryApi';
import toast from 'react-hot-toast';
import AxiosToastError from '../utils/AxiosToastError';
import Axios from '../utils/Axios';

const ResetPassword = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [data, setData] = useState({
    email: '',
    newPassword: '',
    confirmPassword: ''
  })

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const validateValue = Object.values(data).every(el => el)

  useEffect(() => {
    if (!(location?.state?.data?.success)) {
      navigate('/')
    }

    if (location?.state?.email) {
      setData((prev) => {
        return {
          ...prev,
          email: location?.state?.email
        }
      })
    }
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setData((prev) => {
      return {
        ...prev,
        [name]: value
      }
    })
  }


  console.log('resetPassword', data)

  const handleSubmit = async (e) => {
    e.preventDefault()


    try {
      const response = await Axios({
        ...SummaryApi.resetPassword,
        data: data

      })

      if (response.data.error) {
        toast.error(response.data.message)
      }

      if (response.data.success) {
        toast.success(response.data.message)
        navigate('/login')
        setData({
          email: '',
          newPassword: '',
          confirmPassword: ''
        })
      }

    } catch (error) {
      AxiosToastError(error)
    }

  }

  return (
    <>
      <section className='w-full container mx-auto px-2'>
        <div className='bg-white my-4 w-full max-w-lg mx-auto rounded p-7'>
          <p className='flex justify-center text-green-700 font-bold text-2xl'>Reset Password</p>
          <form className='grid gap-4 py-4' onSubmit={handleSubmit}>

            <label htmlFor=" newPassword">New password:</label>
            <div className='bg-blue-50 p-2 border rounded flex items-center focus-within:border-primary-200'>
              <input
                type={showPassword ? 'text' : 'password'}
                name='newPassword'
                id='password'
                value={data.newPassword}
                onChange={handleChange}
                placeholder='enter your new password'
                className='w-full outline-none'
              />
              <div onClick={() => setShowPassword(prev => !prev)} className='cursor-pointer'>
                {
                  showPassword ? (
                    <FaEye />
                  ) : (
                    <FaEyeSlash />
                  )
                }
              </div>
            </div>

            <label htmlFor=" confirmPassword">Confirm password:</label>
            <div className='bg-blue-50 p-2 border rounded flex items-center focus-within:border-primary-200'>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                name='confirmPassword'
                id='password'
                value={data.confirmPassword}
                onChange={handleChange}
                placeholder='enter your confirm password'
                className='w-full outline-none'
              />
              <div onClick={() => setShowConfirmPassword(prev => !prev)} className='cursor-pointer'>
                {
                  showPassword ? (
                    <FaEye />
                  ) : (
                    <FaEyeSlash />
                  )
                }
              </div>
            </div>

            <button disabled={!validateValue} className={`${validateValue ? 'bg-green-800 hover:bg-green-700' : 'bg-gray-500'}
             text-white font-semibold rounded py-2 my-3 tracking-wide`}>
              Change Password
            </button>
          </form>
          <p>
            Already have an account ? <Link to={'/login'}
              className='font-semibold text-green-700 hover:text-green-800'>Login</Link>
          </p>
        </div>
      </section>
    </>
  )
}

export default ResetPassword