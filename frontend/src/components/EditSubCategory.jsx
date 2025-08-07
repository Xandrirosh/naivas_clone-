import React, { use, useState } from 'react'
import { IoClose } from "react-icons/io5";
import uploadImage from '../utils/uploadImage';
import { useSelector } from 'react-redux';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import { toast } from 'react-hot-toast';
import AxiosToastError from '../utils/AxiosToastError';
const EditSubCategory = ({ close, data ,fetchData}) => {
    const [subCategoryData, setSubCategoryData] = useState({
        _id: data._id,
        name: data.name,
        image: data.image,
        category: data.category || []
    });

    const allCategory = useSelector(state => state.product.allCategory)

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSubCategoryData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubCategoryImage = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const response = await uploadImage(file)
        const imageResponse = response.data.secure_url;

        setSubCategoryData((prev) => {
            return {
                ...prev,
                image: imageResponse
            }

        })
    }

    const handleRemoveCategorySelected = (categoryId) => {
        const index = subCategoryData.category.findIndex(el => el._id === categoryId);
        subCategoryData.category.splice(index, 1);
        setSubCategoryData((prev) => {
            return {
                ...prev
            }
        })
    }

    const handleSubmitCategory = async (e) => {
        e.preventDefault();
        try {
            const response = await Axios({
                ...SummaryApi.updateSubCategory,
                data: subCategoryData
            })
            const { data: responseData } = response;
            if (responseData.success) {
                toast.success(responseData.message);
                if (close) {
                    close();
                }
                if(fetchData){
                    fetchData()
                }
            }

        } catch (error) {
            AxiosToastError(error);
        }
    }

    return (
        <section className='fixed top-0 left-0 w-full h-full bg-black/50 z-50 flex items-center justify-center p-4'>
            <div className='bg-white p-4 rounded w-full max-w-5xl'>
                <div className='flex items-center justify-between gap-3'>
                    <h1 className='font-semibold'> Edit Sub Category</h1>
                    <button onClick={close}>
                        <IoClose size={25} />
                    </button>
                </div>
                <form className='grid gap-2 my-3' onSubmit={handleSubmitCategory} >
                    <div className='grid gap-1'>
                        <label htmlFor='name'>Name</label>
                        <input
                            id='name'
                            name='name'
                            value={subCategoryData.name}
                            onChange={handleChange}
                            type="text"
                            placeholder='Enter Sub Category Name'
                            className=' bg-blue-50 p-3 border focus-within:border-primary-200 outline-none rounded' />
                    </div>
                    <div className='grid gap-1'>
                        <p>Image</p>
                        <div className='flex gap-4 flex-col lg:flex-row md:flex-row items-center'>
                            <div className='border bg-blue-50 h-36 w-full lg:w-36 md:w-36 flex items-center justify-center rounded'>
                                {
                                    !subCategoryData.image ? (
                                        <p className='text-sm text-neutral-400'>No image</p>
                                    ) : (
                                        <img
                                            src={subCategoryData.image}
                                            alt="subCategory"
                                            className='h-full w-full object-scale-down '
                                        />
                                    )
                                }
                            </div>
                            <label htmlFor='uploadSubCategoryImage'>
                                <div className='px-4 py-2 border border-primary-100 text-primary-200 rounded hover:bg-primary-200 hover:text-neutral-900 cursor-pointer'>
                                    Upload Image
                                </div>
                                <input
                                    type="file"
                                    id='uploadSubCategoryImage'
                                    className='hidden'
                                    onChange={handleSubCategoryImage}
                                />
                            </label>
                        </div>
                    </div>

                    <div className='grid gap-1'>
                        <label >Select Category</label>
                        <div className='border focus-within:border-primary-200 rounded'>
                            {/*display value**/}
                            <div className='flex flex-wrap gap-2 '>
                                {
                                    subCategoryData.category.map((category, index) => {
                                        return (
                                            <p key={category._id + 'selectedValue'} className='bg-white shadow-md px-1 m-1 flex items-center gap-2'>
                                                {category.name}
                                                <div className='cursor-pointer hover:text-red-600' onClick={() => handleRemoveCategorySelected(category._id)} >
                                                    <IoClose size={20} />
                                                </div>
                                            </p>
                                        )
                                    })
                                }

                            </div>
                            {/*display category**/}
                            <select
                                onChange={(e) => {
                                    const value = e.target.value;
                                    const categoryDetails = allCategory.find(el => el._id === value)
                                    setSubCategoryData((prev) => {
                                        return {
                                            ...prev,
                                            category: [...prev.category, categoryDetails]
                                        }
                                    })
                                }}
                                className='w-full p-2 bg-transparent outline-none border' >
                                <option value={""} >Select Category</option>
                                {
                                    allCategory.map((category) => {
                                        return (
                                            <option key={category._id + 'subCategory'} value={category?._id}>
                                                {category?.name}
                                            </option>
                                        )
                                    })
                                }
                            </select>
                        </div>
                    </div>
                    <button
                        className={`px-4 py-2 border font-semibold ${subCategoryData?.name && subCategoryData?.image && subCategoryData?.category[0]
                            ? 'bg-primary-200 hover:bg-primary-100'
                            : 'bg-gray-200'
                            }`}
                    >
                        Submit
                    </button>
                </form>
            </div>
        </section>
    )
}

export default EditSubCategory