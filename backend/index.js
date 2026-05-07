import express from "express";
import mongoose from "mongoose";

import cors from "cors";
import dotenv from "dotenv";
import { connectDb } from "./db/db.js";
import authRoute from "./routes/auth.routes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
connectDb();

app.post("/api/auth", authRoute);
app.post("/api/auth", authRoute);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
