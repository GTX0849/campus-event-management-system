import express from 'express'
import cors from 'cors'
import connectDB from './db/db.js'
import Event from './model/Events.js'

const app = express()
app.use(express.json())
app.use(cors())

connectDB()

app.get('/api/events', async (req, res) => {
    const events = await Event.find()
    res.json(events)
})

app.post('/api/events', async (req, res) => {
    const event = new Event(req.body)
    await event.save()
    res.json(event)
})

app.put('/api/events/:id', async (req, res) => {
    try {
        const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true })
        res.json(event)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

app.delete('/api/events/:id', async (req, res) => {
    try {
        const event = await Event.findByIdAndDelete(req.params.id)
        res.json(event)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

app.listen(5000, () => {
    console.log('Server is running on port 5000')
})
