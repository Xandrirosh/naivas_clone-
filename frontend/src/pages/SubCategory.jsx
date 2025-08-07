import React, { useEffect, useState } from 'react'
import UploadSubCategory from '../components/UploadSubCategory';
import AxiosToastError from '../utils/AxiosToastError';
import SummaryApi from '../common/SummaryApi';
import Axios from '../utils/Axios';
import Table from '../components/Table';
import { createColumnHelper } from '@tanstack/react-table'
import ViewImage from '../components/ViewImage';
import { HiOutlinePencilSquare } from "react-icons/hi2";
import { RiDeleteBin6Line } from "react-icons/ri";
import EditSubCategory from '../components/EditSubCategory';
import ConfrimBox from '../components/ConfrimBox';
import toast from 'react-hot-toast';

const SubCategory = () => {
  const [openSubCategory, setOpenSubCategory] = useState(false);
  const [subCategory, setSubCategory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [imageURL, setImageURL] = useState('')
  const [openEdit, setOpenEdit] = useState(false)
  const [editData, setEditData] = useState({
    _id: ''
  })
  const [openDeleteConfirmBox, setOpenDeleteConfirmBox] = useState(false)
  const [deleteSubCategory, setDeleteSubCategory] = useState({
    _id: ''
  })
  
  const columnHelper = createColumnHelper()
  const fetchSubCategory = async () => {
    try {
      setLoading(true);
      const response = await Axios({
        ...SummaryApi.getSubCategory,
      });
      const { data: responseData } = response;
      if (responseData.success) {
        setSubCategory(responseData.data);
      }
    } catch (error) {
      AxiosToastError(error);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    fetchSubCategory();
  }, []);

  const column = [
    columnHelper.accessor('name', {
      header: 'Name'
    }),
    columnHelper.accessor('image', {
      header: 'Image',
      cell: ({ row }) => {
        return <div className='flex justify-center items-center'>
          <img
            src={row.original.image}
            alt={row.original.name}
            className='w-8 h-8 cursor-pointer'
            onClick={() => {
              setImageURL(row.original.image)
            }}
          />
        </div>
      }
    }),
    columnHelper.accessor('category', {
      header: 'Category',
      cell: ({ row }) => {
        return (
          <>
            {
              row.original.category.map((c, index) => {
                return (
                  <p key={c._id + 'cname'} className='shadow-md px-1 inline-block'>{c.name}</p>
                )
              })
            }
          </>
        )
      }
    }),
    columnHelper.accessor('_id', {
      header: 'Action',
      cell: ({ row }) => {
        return (
          <div className='flex items-center justify-center gap-4'>
            <button
              onClick={()=>{
                setOpenEdit(true)
                setEditData(row.original)
              }}
              className='p-2 bg-green-100 rounded-full hover:text-green-600'>
              <HiOutlinePencilSquare size={20} />
            </button>
            <button
            onClick={()=>{
              setOpenDeleteConfirmBox(true)
              setDeleteSubCategory(row.original)
            }}
              className='p-2 bg-red-100 rounded-full hover:text-red-600'>
              <RiDeleteBin6Line size={20} />
            </button>
          </div>
        )
      }
    })
  ]
  const handleDeleteSubCategory = async () =>{
    try {
      const response = await Axios({
        ...SummaryApi.deleteSubCategory,
        data:deleteSubCategory
      })
      const {data : responseData} = response

      if(responseData.success){
        toast.success(responseData.message)
        fetchSubCategory()
        setOpenDeleteConfirmBox(false)
        setDeleteSubCategory({_id:''})
      }
    } catch (error) {
      AxiosToastError(error)
    }
  }
  return (
    <section>
      <div className='bg-white p-5 shadow-md flex items-center justify-between'>
        <h1 className=' font-semibold'>Sub Category</h1>
        <button onClick={() => setOpenSubCategory(true)} className='text-sm border border-primary-200 hover:bg-primary-200 px-3 py-1 rounded'>Add Sub Category</button>
      </div>
      <div className='overflow-auto w-full max-w-[95vw]'>
        <Table
          data={subCategory}
          column={column}
        />
      </div>
      {
        openSubCategory && (
          <UploadSubCategory
            fetchData={fetchSubCategory}
            close={() => setOpenSubCategory(false)}
          />
        )
      }
      {
        imageURL &&
        <ViewImage url={imageURL} close={() => setImageURL('')} />
      }
      {
        openEdit &&
        <EditSubCategory data={editData} close={()=>setOpenEdit(false)} fetchData={fetchSubCategory}/>
      }
      {
        openDeleteConfirmBox &&
        <ConfrimBox cancel={()=>setOpenDeleteConfirmBox(false)} close={()=>setOpenDeleteConfirmBox(false)} confirm={handleDeleteSubCategory} />
      }
    </section>
  )
}

export default SubCategory