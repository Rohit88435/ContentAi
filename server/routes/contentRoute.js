import express from "express";

import { isAuth } from "../middleware/isAuth.js";
import {
  generateContent,
  getMyContent,
} from "../controllers/contentController.js";

const contentRoute = express.Router();

contentRoute.post("/generate", isAuth, generateContent);
contentRoute.get("/mycontent", isAuth, getMyContent);

export default contentRoute;
