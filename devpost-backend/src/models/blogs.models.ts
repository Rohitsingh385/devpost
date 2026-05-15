import mongoose, { Document, Mongoose } from "mongoose";

const BlogSchema = new mongoose.Schema({
    title:  {
        type: String,
        required: true
    },
    body: {
        type: String,
        required: true,
    },
    tags: {
        type: [String],
        default: []
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    image: {
        type: String
    },
    bannerImage: {
        type: String
    },
    likes: {
        type: Number,
        default: 0
    },
   
})

export const BlogModel = mongoose.model("Blog", BlogSchema)