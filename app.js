import express from "express";
import connectToDatabase from "./database/mongodb.js";
import userRouter from "./routes/user.router.js";
import subscriptionRouter from './routes/subscription.router.js'
import authRouter from './routes/auth.routes.js'

import { PORT } from "./config/env.js";

const app = express();
// const port = 3000;

app.use('/api/v1/auth' , authRouter);
app.use('/api/v1/subscription' , subscriptionRouter);
app.use('/api/v1/user' , userRouter);

     
app.get('/' ,(req , res) => {
    res.send("welcome to the page  !")
});

app.listen(PORT , async () => {
    console.log(`server is running at port ${PORT}`);

    await connectToDatabase();
})

export default app