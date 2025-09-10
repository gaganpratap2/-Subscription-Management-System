import express from "express";

import { PORT } from "./config/env.js";

const app = express();
// const port = 3000;

app.get('/' , (req , res) => {
    res.send("welcome to the page !")
});

app.listen(PORT , () => {
    console.log(`server is running at port ${PORT}`);
})

export default app