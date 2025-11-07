// models/Query.js
import mongoose from "mongoose";

const querySchema = new mongoose.Schema({
    description: {
        type: String,
        required: true,
        trim: true
    },
    image: {
        type: String, // store image URL (can be from Cloudinary, Firebase, etc.)
        required: true
    },
    latitude: {
        type: Number,
        required: true
    },
    longitude: {
        type: Number,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Query = mongoose.model("Query", querySchema);

export default Query;
