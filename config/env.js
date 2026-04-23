import { config } from "dotenv";

// config(options , {path : '.env'});
// export const {PORT} = process.env; 

config({path : `.env.${process.env.NODE_ENV  || 'development'}.local` });
export const {PORT , NODE_ENV , DB_URI , JWT_SECRET , JWT_EXPIRE_IN} = process.env;





 

// mongodb+srv://subscription:subscription123@cluster0.q6ifjqp.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

// mongodb+srv://subscription:<db_password>@cluster0.q6ifjqp.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0