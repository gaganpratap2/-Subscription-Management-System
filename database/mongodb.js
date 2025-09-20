import mongoose from "mongoose";

import { DB_URI , NODE_ENV } from "../config/env.js";

if(!DB_URI){
    throw new Error("PLEASE DEFINE MONGODB URI CORRECTLY")
}

const connectToDatabase = async () => {
    try {
        
        await mongoose.connect(DB_URI);
        console.log(`CONNECTED TO DATABASE IN ${NODE_ENV} MODE`);
        

    } catch (error) {
        console.log("ERROR IN CONNECTING DATABASE: " , error);
        process.exit(1)
        
    }
}

export default connectToDatabase;