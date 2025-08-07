import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FaUserCircle } from "react-icons/fa";
import UserProfileAvatarEdit from '../components/UserProfileAvatarEdit';
import { useEffect } from 'react';
import AxiosToastError from '../utils/AxiosToastError';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import toast from 'react-hot-toast';
import { setUserDetails } from '../reduxStore/userSlice';
import FetchUserDetails from '../utils/FetchUserDetails';
const Profile = () => {
  const user = useSelector(state => state.user)
  const dispatch = useDispatch()
  const [openProfileAvatarEdit, setProfileAvatarEdit] = useState(false)
  const [userData, setUserData] = useState({
    name: user.name,
    email: user.email,
    mobile: user.mobile
  })

  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setUserData({
      name: user.name,
      email: user.email,
      mobile: user.mobile
    })
  }, [user])

  const handleOnchange = (e) => {
    const { name, value } = e.target

    setUserData((prev) => {
      return {
        ...prev,
        [name]: value
      }
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const response = await Axios({
        ...SummaryApi.updateUserDetails,
        data: userData
      })

      const { data: responseData } = response

      if (responseData.success) {
        toast.success(responseData.message)
        const userData = await FetchUserDetails()
        dispatch(setUserDetails(userData.data))
      }
    } catch (error) {
      AxiosToastError(error)
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className='p-4'>
      {/**profile uplaod and display image */}
      <div className='w-20 h-20 flex items-center justify-center rounded-full overflow-hidden drop-shadow-lg'>
        {
          user.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              className='w-full h-full'
            />
          ) : (
            <FaUserCircle size={65} />
          )
        }
      </div>
      <button onClick={() => setProfileAvatarEdit(true)} className='text-xs min-w-20 border px-1 py-1 mt-1 rounded-full hover:border-primary-200'>Edit</button>
      {
        openProfileAvatarEdit && (
          <UserProfileAvatarEdit close={() => setProfileAvatarEdit(false)} />
        )
      }
      {/**image ,email, mobile change password */}
      <form className='my-4 grid gap-4' onSubmit={handleSubmit} >
        <div className='grid'>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            placeholder='enter your name'
            className='p-2 bg-blue-50 outline-none border focus-within:border-primary-200 rounded'
            value={userData.name}
            name='name'
            onChange={handleOnchange}
            required
          />
        </div>

        <div className='grid'>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            placeholder='enter your email'
            className='p-2 bg-blue-50 outline-none border focus-within:border-primary-200 rounded'
            value={userData.email}
            name='email'
            onChange={handleOnchange}
            required
          />
        </div>

        <div className='grid'>
          <label htmlFor="mobile">Mobile</label>
          <input
            type="number"
            placeholder='enter your mobile'
            className='p-2 bg-blue-50 outline-none border focus-within:border-primary-200 rounded'
            value={userData.mobile}
            name='mobile'
            onChange={handleOnchange}
            required
          />
        </div>

        <button className='border px-4 py-2 font-semibold hover:bg-primary-200 border-primary-200 rounded'>
          {
            loading ? 'loading' : 'Submit'
          }
        </button>
      </form>
    </div>
  )
}

export default Profile