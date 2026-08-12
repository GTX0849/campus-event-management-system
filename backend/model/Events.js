import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
    eventName: {
        type: String,
        required: true
    },
    eventType: {
        type: String,
        required: true
    },
    resourcePerson: {
        type: String,
        required: true
    },
    eventDate: {
        type: String,
        required: true
    },
    venue: {
        type: String,
        required: true
    },
    maxParticipants: {
        type: Number,
        required: true
    },
    registrationStatus: { type: String, required: true },
})

const Event = mongoose.model('Event', eventSchema)
export default Event