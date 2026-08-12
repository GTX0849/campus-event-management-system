import React, { useState, useEffect } from 'react'
import axios from 'axios'

export const UpdateEvent = () => {

  const [events, setEvents] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [editFormData, setEditFormData] = useState({
    eventName: '',
    eventType: '',
    resourcePerson: '',
    eventDate: '',
    venue: '',
    maxParticipants: '',
    registrationStatus: ''
  })

  const fetchEventData = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/events')
      setEvents(response.data)
    } catch (error) {
      console.error('Error fetching events:', error)
    }
  }

  const handleEditClick = (event) => {
    setEditingId(event._id)
    setEditFormData({
      eventName: event.eventName || '',
      eventType: event.eventType || '',
      resourcePerson: event.resourcePerson || '',
      eventDate: event.eventDate || '',
      venue: event.venue || '',
      maxParticipants: event.maxParticipants || '',
      registrationStatus: event.registrationStatus || ''
    })
  }

  const handleEditChange = (e) => {
    setEditFormData({
      ...editFormData,
      [e.target.name]: e.target.value
    })
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    try {
      await axios.put(`http://localhost:5000/api/events/${editingId}`, editFormData)
      setEditingId(null)
      fetchEventData()
    } catch (error) {
      console.error('Error updating event:', error)
    }
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/events/${id}`)
      fetchEventData()
    } catch (error) {
      console.error('Error deleting event:', error)
    }
  }

  useEffect(() => {
    fetchEventData()
  }, [])

  return (
    <div className='min-h-screen p-10 bg-gray-400 flex flex-col items-center gap-6'>
      {editingId && (
        <div className='w-2xl p-6 text-black bg-gray-200 border border-black shadow-2xl rounded-2xl'>
          <h1 className='text-2xl font-medium text-red-300 mb-4'>Update Event</h1>
          <form onSubmit={handleUpdate}>
            <div className='mt-2'>
              <label className='block text-sm text-gray-600 font-medium'>Event Name</label>
              <input
                className='w-full p-2 border-2 border-black rounded-xl'
                type="text"
                name="eventName"
                placeholder="Enter the Event Name"
                value={editFormData.eventName}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className='mt-2'>
              <label className='block text-sm text-gray-600 font-medium'>Event Type</label>
              <input
                className='w-full p-2 border-2 border-black rounded-xl'
                type="text"
                name="eventType"
                placeholder="Workshop / Hackathon / Seminar / "
                value={editFormData.eventType}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className='mt-2'>
              <label className='block text-sm text-gray-600 font-medium'>Resource Person</label>
              <input
                className='w-full p-2 border-2 border-black rounded-xl'
                type="text"
                name="resourcePerson"
                placeholder="Resource Person"
                value={editFormData.resourcePerson}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className='mt-2'>
              <label className='block text-sm text-gray-600 font-medium'>Event Date</label>
              <input
                className='w-full p-2 border-2 border-black rounded-xl'
                type="text"
                name="eventDate"
                placeholder="dd/MM/yyyy"
                value={editFormData.eventDate}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className='mt-2'>
              <label className='block text-sm text-gray-600 font-medium'>Venue</label>
              <input
                className='w-full p-2 border-2 border-black rounded-xl'
                type="text"
                name="venue"
                placeholder="Enter the Venue"
                value={editFormData.venue}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className='mt-2'>
              <label className='block text-sm text-gray-600 font-medium'>Max Participants</label>
              <input
                className='w-full p-2 border-2 border-black rounded-xl'
                type="number"
                name="maxParticipants"
                placeholder="Enter the Max Participants"
                value={editFormData.maxParticipants}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className='mt-2'>
              <label className='block text-sm text-gray-600 font-medium'>Registration Status</label>
              <input
                className='w-full p-2 border-2 border-black rounded-xl'
                type="text"
                name="registrationStatus"
                placeholder="Enter the Registration Status"
                value={editFormData.registrationStatus}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className='flex gap-4 mt-6'>
              <button
                className='w-full p-2 bg-green-500 rounded-xl font-medium text-white cursor-pointer'
                type='submit'
              >
                Save Changes
              </button>
              <button
                className='w-full p-2 bg-gray-500 rounded-xl font-medium text-white cursor-pointer'
                type='button'
                onClick={() => setEditingId(null)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className='w-full bg-gray-200 p-6 rounded-2xl border border-black shadow-2xl'>
        <table className='w-full border border-black text-black'>
          <thead>
            <tr>
              <td className='p-2 border border-black font-medium'>Event Name</td>
              <td className='p-2 border border-black font-medium'>Event Type</td>
              <td className='p-2 border border-black font-medium'>Resource Person</td>
              <td className='p-2 border border-black font-medium'>Event Date</td>
              <td className='p-2 border border-black font-medium'>Venue</td>
              <td className='p-2 border border-black font-medium'>Max Participants</td>
              <td className='p-2 border border-black font-medium'>Registration Status</td>
              <td className='p-2 border border-black font-medium'>Actions</td>
            </tr>
          </thead>

          <tbody>
            {events.map((event) => (
              <tr key={event._id}>
                <td className='p-2 border border-black'>{event.eventName}</td>
                <td className='p-2 border border-black'>{event.eventType}</td>
                <td className='p-2 border border-black'>{event.resourcePerson}</td>
                <td className='p-2 border border-black'>{event.eventDate}</td>
                <td className='p-2 border border-black'>{event.venue}</td>
                <td className='p-2 border border-black'>{event.maxParticipants}</td>
                <td className='p-2 border border-black'>{event.registrationStatus}</td>
                <td className='p-2 border border-black flex gap-2'>
                  <button className='text-green-500 font-medium cursor-pointer' onClick={() => handleEditClick(event)}>Update</button>
                  <button className='text-red-500 font-medium cursor-pointer' onClick={() => handleDelete(event._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}


