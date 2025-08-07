import { useEffect, useState } from 'react'
import CardLoading from '../components/CardLoading'
import SummaryApi from '../common/SummaryApi'
import Axios from '../utils/Axios'
import AxiosToastError from '../utils/AxiosToastError'
import CardProduct from '../components/CardProduct'
import InfiniteScroll from 'react-infinite-scroll-component'
import { useLocation } from 'react-router-dom'
import noDataImage from '../assets/nothing here yet.webp'

const SearchPage = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const loadingArrayCard = new Array(10).fill(null)
  const [page, setPage] = useState(1)
  const [totalPage, setTotalPage] = useState(1)
  const params = useLocation()
  const searchText = params?.search?.slice(3)

  const fetchData = async () => {
    try {
      setLoading(true)
      const response = await Axios({
        ...SummaryApi.searchProduct,
        data: {
          search: searchText,
          page: page
        }
      })
      const { data: responseData } = response
      if (responseData.success) {
        if (responseData.page == 1) {
          setData(responseData.data)
        } else {
          setData((prev) => {
            return [
              ...prev,
              ...responseData.data
            ]
          })
        }
      }
      setTotalPage(responseData.totalNoPage)
    } catch (error) {
      AxiosToastError(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [page, searchText])
  const handleFetchMore = () => {
    if (totalPage > page) {
      setPage(prev => prev + 1)
    }
  }
  return (
    <section className='bg-white '>
      <div className='container mx-auto p-4'>
        <p className='font-semibold'>Search Results: {data.length}</p>
      </div>
      <InfiniteScroll
        dataLength={data.length} hasMore={true} next={handleFetchMore}>
        <div className='grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 m-4 gap-2 '>
          {
            data.map((p, index) => {
              return (
                <CardProduct data={p} key={p?._id + 'searchproduct' + index} />
              )
            })
          }
          {/**loading data */}
          {
            loading && (
              loadingArrayCard.map((_, index) => {
                return (
                  <CardLoading key={'loadingsearchpage' + index} />
                )
              })
            )
          }
        </div>
      </InfiniteScroll>
      {
        //No data available
        !data[0] && !loading && (
          <div className='flex justify-center items-center flex-col w-fit mx-auto '>
            <img
              src={noDataImage}
              alt=""
              className='w-full h-full max-w-sm max-h-sm'
            />
            <p className='font-semibold my-2'>No Data Found</p>
          </div>
        )
      }
    </section>
  )
}

export default SearchPage