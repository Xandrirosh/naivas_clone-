import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import AxiosToastError from '../utils/AxiosToastError'
import Axios from '../utils/Axios'
import SummaryApi from '../common/SummaryApi'
import CardLoading from './CardLoading'
import CardProduct from './CardProduct'
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import { useSelector } from 'react-redux'
import validUrlConvert from '../utils/validUrlConvert'

const CategoryProductDisplay = ({ id, name }) => {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)
    const containerRef = useRef()
    const subCategoryData = useSelector(state => state.product.allSubCategory)
    const loadingCardNumber = new Array(6).fill(null)

    const fetchCategoryProduct = async () => {
        try {
            setLoading(true)
            const response = await Axios({
                ...SummaryApi.getProductByCategory,
                data: {
                    id: id
                }
            })
            const { data: responseData } = response
            if (responseData.success) {
                setData(responseData.data)
            }
        } catch (error) {
            AxiosToastError(error)
        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        fetchCategoryProduct()
    }, [])

    const handleScrollRight = () => {
        containerRef.current.scrollLeft += 200
    }
    const handleScrollLeft = () => {
        containerRef.current.scrollLeft -= 200
    }

    const handleRedirectProductListPage = () => {
        if (!name || !id || !subCategoryData?.length) return null;

        const subCategory = subCategoryData.find(sub =>
            sub.category?.some(c => c._id === id)
        );

        // Guard clause: return null if no matching subcategory
        if (!subCategory || !subCategory.name || !subCategory._id) return null;

        const url = `/${validUrlConvert(name)}-${id}/${validUrlConvert(subCategory.name)}-${subCategory._id}`;
        return url;
    };

    const redirectUrl = handleRedirectProductListPage()


    return (
        <div>
            <div className='conatiner mx-auto p-4 flex items-center justify-between gap-4'>
                <h3 className='font-bold text-lg md:text-xl'>{name}</h3>
                <Link to={redirectUrl} className='text-green-800 hover:text-green-500'>see all</Link>
            </div>
            <div className='relative flex items-center'>
                <div className='flex gap-4 md:gap-6 lg:gap-6 container mx-4 px-4 overflow-x-scroll scrollbar-none scroll-smooth' ref={containerRef}>
                    {loading &&
                        loadingCardNumber.map((_, index) => {
                            return (
                                <CardLoading key={'displayproducts' + index} />
                            )
                        })
                    }
                    {
                        data.map((p, index) => {
                            return (
                                <CardProduct data={p} key={p._id + 'CategoryProductdisplay' + index} />
                            )
                        })
                    }


                </div>
                <div className='w-full left-0 right-0 container mx-auto   absolute hidden lg:flex justify-between'>
                    <button onClick={handleScrollLeft} className='z-10 relative bg-green-100 hover:bg-green-200 shadow-lg p-2 rounded-full text-lg '>
                        <FaAngleLeft />
                    </button>
                    <button onClick={handleScrollRight} className='z-10 relative bg-green-100 hover:bg-green-200 shadow-lg p-2 rounded-full text-lg'>
                        <FaAngleRight />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default CategoryProductDisplay