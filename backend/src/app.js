import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import applicationRoutes from "./routes/index.js";
import { connectDB } from "./config/db-config.js";
import dotenv from "dotenv"

const app = express();

dotenv.config()
connectDB()

//middleware
app.use(express.json());
app.use(cors());
app.use(cookieParser());

// app.get("/", (req, res) => {
//   res.json({
//     message: "getting message",
//   });
// });


// application routes
app.use('/api/v1',applicationRoutes)

export default app;
