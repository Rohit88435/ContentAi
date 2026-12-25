import express from "express";
import dotenv from "dotenv";
import { connectDb } from "./config/db.js";
import authRoute from "./routes/authRoute.js";
import cookieParser from "cookie-parser";
import cors from "cors";
dotenv.config();

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

const port = process.env.PORT;

app.get("/health", (req, res) => {
  res.status(400).json({ message: "hello from server" });
});

app.use("/api/auth", authRoute);

app.listen(port, () => {
  console.log("server started");
  connectDb();
});
