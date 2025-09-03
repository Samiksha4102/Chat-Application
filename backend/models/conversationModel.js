import mongoose from "mongoose";
import { Message } from "./messageModel.js";

const conversationModel = new mongoose.Schema({
    participants: [{
        type: mongoose.Schema.Types.ObjectId, // Reference to User model
        ref: "User"
    }],
    messages: [{
        type: mongoose.Schema.Types.ObjectId, // Reference to Message model
        ref: "Message"
    }]

},{timestamps: true});
export const Conversation = mongoose.model("Conversation", conversationModel);