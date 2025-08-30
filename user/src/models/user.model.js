import mongoose,{Schema} from "mongoose";


const UserSchema = new mongoose.Schema({
email: { type: String, unique: true, required: true, index: true },
name: String,
passwordHash: { type: String, required: true },
tasks: [{ type: String, index: true }], 
}, { timestamps: true });


export default mongoose.model('User', UserSchema);

