import { useState } from 'react'
import toast from 'react-hot-toast';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import AxiosToastError from '../utils/AxiosToastError';
import { Link, useNavigate } from 'react-router-dom'

const ForgotPassword = () => {
  const [data, setData] = useState({
    email: ''
  })

  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setData((prev) => {
      return {
        ...prev,
        [name]: value
      }
    })
  }

  const validateValue = Object.values(data).every(el => el)

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const response = await Axios({
        ...SummaryApi.forgot_password,
        data: data

      })

      if (response.data.error) {
        toast.error(response.data.message)
      }

      if (response.data.success) {
        toast.success(response.data.message)
         navigate('/verification-otp',{
          state:data
        })
        setData({
          email: ''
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
          <p className='flex justify-center text-green-700 font-bold text-2xl'>Forgot Password</p>
          <form className='grid gap-4 py-4' onSubmit={handleSubmit}>

            <div className='grid gap-1'>
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                name='email'
                id='email'
                value={data.email}
                onChange={handleChange}
                placeholder='enter your email'
                className='bg-blue-50 p-2 border rounded outline-none focus:border-primary-200'
              />
            </div>


            <button disabled={!validateValue} className={`${validateValue ? 'bg-green-800 hover:bg-green-700' : 'bg-gray-500'}
             text-white font-semibold rounded py-2 my-3 tracking-wide`}>
              Send Otp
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

export default ForgotPassword