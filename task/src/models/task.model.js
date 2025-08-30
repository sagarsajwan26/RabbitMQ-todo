import mongoose,{Schema} from "mongoose";



const TaskSchema = new mongoose.Schema({
ownerId: { type: String, index: true, required: true },
title: { type: String, required: true },
completed: { type: Boolean, default: false }
}, { timestamps: true });



TaskSchema.index({ ownerId: 1, createdAt: -1 });


export default mongoose.model('Task', TaskSchema);