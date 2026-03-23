import express from "express";
import router from "./routes";
import { errorHandler } from "./middlewares/errorHandler";
import config from "./config/config";
import connectDB from "./config/db";
import cors from "cors";



const app = express();

connectDB();


// parse json in request body
app.use(express.json());
app.use(cors());

/**
 * @route /api
 * @description every routes defined here inside this route
 */ 
app.use("/api", router);

/* usually a last middleware which throw error until and unless another middleware isn't defined so we usually don't call next() inside errorhandler */
app.use(errorHandler);


app.listen(config.PORT, ()=> {
    console.log(`APP is running on PORT ${config.PORT}`)
})