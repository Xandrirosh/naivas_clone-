import { Link, useLocation } from 'react-router-dom'

const Success = () => {
    const location = useLocation()
  return (
    <div className='m-2 w-full max-w-sm bg-green-300 p-4 rounded mx-auto flex flex-col justify-center items-center gap-4'>
        <p className='text-green-800 font-semibold text-lg text-center'>{Boolean(location?.state?.text) ? location?.state?.text : 'Payment' }Successfully</p>
        <Link to={'/'} className='border border-green-900 px-2 py-1 rounded-md hover:bg-green-800 hover:text-white transition-all'>Go To Home</Link>
    </div>
  )
}

export default Success