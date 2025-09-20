import { config } from "dotenv";

config({path : `.env.${process.env.NODE_ENV  || 'development'}.local` });

export const {PORT , NODE_ENV , DB_URI} = process.env;







// mongodb+srv://subscription:subscription123@cluster0.q6ifjqp.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

// mongodb+srv://subscription:<db_password>@cluster0.q6ifjqp.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0