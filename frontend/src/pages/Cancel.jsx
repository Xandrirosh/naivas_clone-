import React from 'react'
import { Link } from 'react-router-dom'

const Cancel = () => {
  return (
    <div className='m-2 w-full max-w-sm bg-red-300 p-4 rounded mx-auto flex flex-col justify-center items-center gap-4'>
        <p className='text-red-800 font-semibold text-lg text-center'>Order Cancel</p>
        <Link to={'/'} className='border border-red-900 px-2 py-1 rounded-md hover:bg-red-800 hover:text-white transition-all'>Go To Home</Link>
    </div>
  )
}

export default Cancel