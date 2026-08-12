import React, { useState } from 'react'
import axios from 'axios'

export const AddEvent = () => {


  const [formData, setFormData] = useState({
    eventName: '',
    eventType: '',
    resourcePerson: '',
    eventDate: '',
    venue: '',
    maxParticipants: '',
    registrationStatus: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const addData = async () => {
      const data = await axios.post('http://localhost:5000/api/events', formData)
      console.log(data)
    }

    addData()

    setFormData({
      ...formData,
      [e.target.name]: ''
    })
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-400'>
      <div className='w-2xl p-6 text-black bg-gray-200 border border-black shadow-2xl rounded-2xl'>
        <h1 className='text-2xl font-medium text-red-300'>Add Event</h1>

        <form onSubmit={handleSubmit}>
          <div className='mt-6'>
            <label className='block text-sm text-gray-600 font-medium'>Event Name</label>
            <input className='w-full p-2 border-2 border-black rounded-xl' type="text" name='eventName' placeholder='Enter the Event Name' value={formData.eventName} onChange={handleChange} />
          </div>

          <div className='mt-2'>
            <label className='block text-sm text-gray-600 font-medium'>Event Type</label>
            <input className='w-full p-2 border-2 border-black rounded-xl' type="text" name='eventType' placeholder='Workshop / Hackathon / Seminar / ' value={formData.eventType} onChange={handleChange} />
          </div>

          <div className='mt-2'>
            <label className='block text-sm text-gray-600 font-medium'>Resource Person</label>
            <input className='w-full p-2 border-2 border-black rounded-xl' type="text" name='resourcePerson' placeholder='Workshop / Hackathon / Seminar / ' value={formData.resourcePerson} onChange={handleChange} />
          </div>

          <div className='mt-2'>
            <label className='block text-sm text-gray-600 font-medium'>Event Date</label>
            <input className='w-full p-2 border-2 border-black rounded-xl' type="text" name='eventDate' placeholder='dd/MM/yyyy' value={formData.eventDate} onChange={handleChange} />
          </div>

          <div className='mt-2'>
            <label className='block text-sm text-gray-600 font-medium'>Venue</label>
            <input className='w-full p-2 border-2 border-black rounded-xl' type="text" name='venue' placeholder='Enter the Venue' value={formData.venue} onChange={handleChange} />
          </div>

          <div className='mt-2'>
            <label className='block text-sm text-gray-600 font-medium'>Max Participants</label>
            <input className='w-full p-2 border-2 border-black rounded-xl' type="number" name='maxParticipants' placeholder='Enter the Max Participants' value={formData.maxParticipants} onChange={handleChange} />
          </div>

          <div className='mt-2'>
            <label className='block text-sm text-gray-600 font-medium'>Registration Status</label>
            <input className='w-full p-2 border-2 border-black rounded-xl' type="text" name='registrationStatus' placeholder='Enter the Registration Status' value={formData.registrationStatus} onChange={handleChange} />
          </div>

          <button className='w-full p-2 bg-red-400 rounded-xl font-medium mt-6 text-white cursor-pointer' type='submit'>Submit</button>
        </form>

      </div>
    </div>
  )
}
