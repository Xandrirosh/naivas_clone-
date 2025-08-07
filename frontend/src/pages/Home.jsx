import banner from '../assets/brand logo.jpeg'
import mobile from '../assets/Naivas-mobile-banner.jpeg'
import { useSelector } from 'react-redux'
import validUrlConvert from '../utils/validUrlConvert.js'
import { useNavigate, Link } from 'react-router-dom'
import CategoryProductDisplay from '../components/CategoryProductDisplay.jsx'
const Home = () => {
  const loadingCategory = useSelector(state => state.product.loadingCategory)
  const categoryData = useSelector(state => state.product.allCategory)
  const subCategoryData = useSelector(state => state.product.allSubCategory)
  const navigate = useNavigate()

  const handleRedirectProductListPage = (id, cat) => {
    const subCategory = subCategoryData.find(sub => {
      const filterData = sub.category.some(c => {
        return c._id == id
      })
      return filterData ? true : null
    })
    const url = `/${validUrlConvert(cat)}-${id}/${validUrlConvert(subCategory.name)}-${subCategory._id}`
    navigate(url)
  }
  return (
    <section className='bg-white' >
      <div className='container mx-auto my-2 px-2'  >
        <div className={`w-full h-full min-h-44 rounded bg-blue-200 ${!banner && 'animate-pulse px-4'} `}>
          {/* desktop banner*/}
          <img
            src={banner}
            alt="banner"
            className='w-full h-64 rounded-md hidden lg:block md:block'
          />
          {/* desktop mobile*/}
          <img
            src={mobile}
            alt="banner"
            className='w-full h-full rounded-md lg:hidden md:hidden'
          />
        </div>
        <div className='container mx-auto my-2 grid grid-cols-4 md:grid-cols-8 lg:grid-cols-10 gap-2' >
          {
            loadingCategory ? (
              new Array(12).fill(null).map((c, index) => {
                return (
                  <div
                    key={index + 'loadingcategory'}
                    className='bg-white rounded p-4 min-h-36 grid gap-2 shadow animate-pulse'>
                    <div className='bg-blue-100 min-h-20 rounded'></div>
                    <div className='bg-blue-100 h-8 rounded'></div>
                  </div>
                )
              })
            ) : (
              categoryData.map((cat, index) => {
                return (
                  <div
                    key={cat._id + 'displayingcategory'}
                    className='w-full h-full' onClick={() => handleRedirectProductListPage(cat._id, cat.name)}>
                    <div>
                      <img
                        src={cat.image}
                        alt=""
                        className='w-full h-full object-scale-down'
                      />
                    </div>
                  </div>
                )
              })
            )
          }
        </div>
      </div>
      {/**display subcategory*/}
      {
        categoryData.map((c, index) => {
          if (!c?.name) return null; // skip if name is missing
          return (
            <CategoryProductDisplay key={c._id + 'categoryproductdisplay'} id={c._id} name={c.name} />
          );
        })
      }

    </section>
  )
}

export default Home