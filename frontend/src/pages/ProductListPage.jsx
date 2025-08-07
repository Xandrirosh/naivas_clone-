import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import Axios from '../utils/Axios'
import AxiosToastError from '../utils/AxiosToastError'
import SummaryApi from '../common/SummaryApi'
import Loading from '../components/Loading'
import CardProduct from '../components/CardProduct'
import validUrlConvert from '../utils/validUrlConvert'

const ProductListPage = () => {
  const [data, setData] = useState([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [totalPage, setTotalPage] = useState(1)

  const params = useParams()
  const allSubCategory = useSelector(state => state.product.allSubCategory)
  const allCategory = useSelector(state => state.product.allCategory)

  const [displaySubCategory, setDisplaySubCategory] = useState([])

  const subCategoryParts = params?.subcategory?.split('-') || []
  const subCategoryName = subCategoryParts.slice(0, subCategoryParts.length - 1).join(' ')

  const categoryId = params.category.split('-').slice(-1)[0]
  const subCategoryId = params.subcategory.split('-').slice(-1)[0]

  const fetchProductsData = async () => {
    try {
      setLoading(true)
      const response = await Axios({
        ...SummaryApi.getProductByCategoryAndSubCategory,
        data: {
          categoryId,
          subCategoryId,
          page,
          limit: 8
        }
      })

      const { data: responseData } = response

      if (responseData.success) {
        setData(prev =>
          page === 1 ? responseData.data : [...prev, ...responseData.data]
        )
        setTotalPage(responseData.totalcount)
      }
    } catch (error) {
      AxiosToastError(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    setPage(1)
    setData([])
  }, [params])

  useEffect(() => {
    fetchProductsData()
  }, [params, page])

  useEffect(() => {
    const enrichedSub = allSubCategory
      .filter(s =>
        s.category.some(el =>
          typeof el === 'string'
            ? el === categoryId
            : el?._id === categoryId || el?.$oid === categoryId
        )
      )
      .map(s => {
        const cat = allCategory.find(c => c._id === categoryId)
        return {
          ...s,
          categoryName: cat?.name || 'category',
          categoryId: cat?._id || categoryId
        }
      })

    setDisplaySubCategory(enrichedSub)
  }, [params, allSubCategory, allCategory])

  return (
    <section className='sticky top-24 lg:top-20 z-10 shadow-md'>
      <div className='container mx-auto grid grid-cols-[100px,1fr] md:grid-cols-[200px,1fr] lg:grid-cols-[300px,1fr]'>
        {/* Subcategory Sidebar */}
        <div className='min-h-[88vh] max-h-[88vh] overflow-y-scroll p-2 lg:py-4 grid gap-1 shadow-md scrollbarCustom'>
          {
            displaySubCategory.map((s, index) => {
              const link = `/${validUrlConvert(s.categoryName)}-${s.categoryId}/${validUrlConvert(s.name)}-${s._id}`
              return (
                <Link
                  key={s._id}
                  to={link}
                  className={`w-full p-2 bg-white lg:flex items-center hover:bg-green-100 rounded-lg cursor-pointer ${subCategoryId === s._id ? 'bg-green-300' : ''}`}
                >
                  <div className='w-fit mx-auto lg:mx-0'>
                    <img
                      src={s.image}
                      alt="sub category"
                      className='w-14 h-24 object-scale-down'
                    />
                  </div>
                  <p className='-mt-6 text-xs text-center'>{s.name}</p>
                </Link>
              )
            })
          }
        </div>

        {/* Product Display */}
        <div className='sticky t-20'>
          <div className='bg-white shadow-md p-4'>
            <h1 className='font-semibold '>{subCategoryName}</h1>
          </div>

         <div className='min-h-[75vh] max-h-[75vh] overflow-y-auto '>
           <div className='grid grid-cols-1 p-4 gap-4 md:grid-cols-3 lg:grid-cols-4 m-4'>
            {
              data.map((p, index) => (
                <CardProduct
                  key={p._id + '-ProductListPage-' + index}
                  data={p}
                />
              ))
            }
          </div>
         </div>
          {
            loading && <Loading />
          }
        </div>
      </div>
    </section>
  )
}

export default ProductListPage
