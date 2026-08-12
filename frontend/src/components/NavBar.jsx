import React from 'react'
import { Link } from 'react-router-dom'

export const NavBar = () => {
  return (
    <div className='w-full border p-4 border-amber-500 shadow-xl flex justify-between'>
      <div>
        <p className='font-medium'><span className='text-amber-300'>CE</span><span className='text-green-300'>MS</span></p>
      </div>

      <div className='flex gap-6 text-red-500 font-medium'>
        <Link to='/add-event'>Add Event</Link>
        <Link to='/update-event'>Update Event</Link>
      </div>
    </div>
  )
}
