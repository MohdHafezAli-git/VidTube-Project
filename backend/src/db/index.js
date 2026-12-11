import mongoose from "mongoose"
import { DB_USER } from "../constants.js"

const connectDB = async ()=>{
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_USER}`)

        console.log(`\n MongoDB connected ! DB host : ${connectionInstance.connection.host}`);
        
    } catch (error) {
        console.log("MomgoDB connection error",error);
        process.exit(1)
    }
}

export default connectDB