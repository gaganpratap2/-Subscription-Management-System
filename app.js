import express from "express";
import connectToDatabase from "./database/mongodb.js";
import userRouter from "./routes/user.router.js";
import subscriptionRouter from './routes/subscription.router.js'
import authRouter from './routes/auth.routes.js'
import errorMiddleware from "./middleware/error.middleware.js";
import cookieParser from "cookie-parser";

import { PORT } from "./config/env.js";

const app = express();

app.use(express.json());  
app.use(express.urlencoded({extended : false}));
app.use(cookieParser());


app.use('/api/v1/auth' , authRouter);     // api/v1/auth/sign-up
app.use('/api/v1/subscription' , subscriptionRouter); // api/v1/subscription/user/123
app.use('/api/v1/user' , userRouter);  // api/v1/user/123

app.use(errorMiddleware)
     
app.get('/' ,(req , res) => {
    res.send("welcome to the page  !")
});

app.listen(PORT , async () => {
    console.log(`server is running at port ${PORT}`);

    await connectToDatabase();
})

export default app