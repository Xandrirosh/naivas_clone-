import { useState } from 'react'
import { useSelector } from 'react-redux'
import AddAddress from '../components/AddAddress'
import { RiDeleteBin5Fill } from "react-icons/ri";
import { FaEdit } from "react-icons/fa";
import EditAddressDetails from '../components/EditAddressDetails';
import SummaryApi from '../common/SummaryApi';
import AxiosToastError from '../utils/AxiosToastError';
import { useGlobalContext } from '../provider/GlobalProvider';
import Axios from '../utils/Axios';
import toast from 'react-hot-toast';

const Address = () => {
  const addressList = useSelector(state => state.address.addressList)
  const [openAddress, setOpenAddress] = useState(false)
  const [openEdit, setOpenEdit] = useState(false)
  const [editData, setEditData] = useState({})
  const {fetchAddress} = useGlobalContext()
  const handleDisableAddress = async (id)=>{
    try {
      const response = await Axios({
        ...SummaryApi.disableAddress,
        data :{
          _id : id
        }
      })
      if(response.data.success){
        toast.success('address removed')
        if(fetchAddress){
          fetchAddress()
        }
      }
    } catch (error) {
      AxiosToastError(error)
    }
  }
  return (
    <div className=''>
      <div className='bg-white shadow-lg p-4 flex items-center justify-between gap-4'>
        <h2 className='font-semibold'>Address</h2>
        <button onClick={() => setOpenAddress(true)} className='border px-2 py-1 rounded-md border-primary-200 hover:bg-primary-200 '>
          Add Address
        </button>
      </div>
      <div className='p-2 grid gap-4 '>
        {
          addressList.map((address, index) => {
            return (
              <div key={'address' + index} className={`border rounded bg-blue-50  p-3 flex gap-2 hover:bg-blue-100 ${!address.status && 'hidden'}`}>
                <div className='w-full'>
                  <p>{address.address_line}</p>
                  <p>{address.city}</p>
                  <p>{address.state}</p>
                  <p>{address.country} - {address.pincode}</p>
                  <p>{address.mobile}</p>
                </div>
                <div className='grid gap-14 '>
                  <button onClick={()=>{
                    setOpenEdit(true)
                    setEditData(address)
                  }} className='bg-green-300 rounded p-1 hover:text-white hover:bg-green-600  border border-black '>
                    <FaEdit  size={20} />
                  </button>
                  <button onClick={()=>handleDisableAddress(address._id)} className='bg-red-300 rounded p-1 hover:text-white hover:bg-red-600  border border-black   ' >
                    <RiDeleteBin5Fill size={20} />
                  </button>
                </div>
              </div>
            )
          })
        }
      </div>
      {
        openAddress && (
          < AddAddress close={() => setOpenAddress(false)} />
        )
      }
      {
        openEdit && (
          <EditAddressDetails data={editData} close={() => setOpenEdit(false)}  />
        )
      }
    </div>
  )
}

export default Address